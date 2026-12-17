# Configuração de ambiente e deploy do CRM da Dose Saudável

Guia para colocar o CRM-Dose (base: Twenty 2.74.0) no ar em produção. Ele parte do
caminho oficial do Twenty, Docker Compose com quatro serviços: `server`, `worker`,
`db` (PostgreSQL 16) e `redis`. O arquivo de referência é
[`packages/twenty-docker/docker-compose.yml`](../packages/twenty-docker/docker-compose.yml).

> **Segredos:** nenhum valor real de senha ou chave vai para este repositório. O arquivo
> `.env` fica só no servidor (ou no cofre de segredos da plataforma escolhida).
> `packages/twenty-docker/.gitignore` impede que um `.env` ali seja commitado, mas o
> repositório ainda não tem `.gitignore` na raiz: não crie `.env` em outras pastas.

## 1. Onde o CRM vai rodar

**Decidido em 17/12/2026: servidor próprio (VPS)** com Docker Compose e um proxy HTTPS
na frente. Ainda faltam escolher o provedor do VPS e o subdomínio do CRM. As outras
opções avaliadas estão na seção 6.

## 2. Arquivos `.env.example` do repositório e quais importam

| Arquivo | Para quê | Importa para a Dose? |
|---|---|---|
| `packages/twenty-docker/.env.example` | Produção com Docker Compose | **Sim, é a base do `.env` de produção** |
| `packages/twenty-server/.env.example` | Desenvolvimento local do backend; lista todas as variáveis opcionais | Só como catálogo de opções |
| `packages/twenty-front/.env.example` | Desenvolvimento local do frontend | Não em produção (o front vem embutido na imagem e usa `SERVER_URL`) |
| `packages/twenty-e2e-testing/.env.example` | Testes Playwright | Não |
| `packages/twenty-website/.env.example` | Site institucional do Twenty | Não |
| `packages/twenty-apps/public/call-recorder/.env.example` | App de exemplo de gravação de chamadas | Não |

## 3. Variáveis obrigatórias em produção

| Variável | O que é | Como obter |
|---|---|---|
| `TAG` | Versão da imagem Docker | Ver seção 5 (imagem) |
| `SERVER_URL` | Endereço público do CRM, com `https://` e sem barra no fim | Ex.: `https://crm.dosesaudavel.com` (definir o subdomínio) |
| `PG_DATABASE_PASSWORD` | Senha do PostgreSQL | `openssl rand -hex 32` (só letras e números, pois entra na URL de conexão) |
| `ENCRYPTION_KEY` | Chave que cifra segredos guardados no banco (tokens de Gmail, chaves de API etc.) | `openssl rand -base64 32` |
| `STORAGE_TYPE` | Onde ficam anexos e fotos: `local` (volume Docker) ou `s3` | `local` para começar |

`PG_DATABASE_USER`, `PG_DATABASE_HOST`, `PG_DATABASE_PORT`, `PG_DATABASE_NAME` e
`REDIS_URL` já têm padrões corretos no compose. Só mude se usar banco ou Redis gerenciados.

**Guarde `ENCRYPTION_KEY` num cofre (ex.: gerenciador de senhas da empresa).** Se ela for
perdida, as integrações conectadas (Gmail, Google Agenda, chaves de IA) param de funcionar
e precisam ser reconectadas. Para trocar a chave, a antiga vai em `FALLBACK_ENCRYPTION_KEY`
durante a rotação. `APP_SECRET` só é necessário em instalações antigas; numa instalação
nova, `ENCRYPTION_KEY` basta.

## 4. Variáveis recomendadas para a Dose Saudável

Estas não vêm no compose por padrão. Para usá-las, acrescente a linha correspondente no
bloco `environment:` do `server` **e** do `worker` (no compose elas já aparecem comentadas).

### E-mail de saída (convites, redefinição de senha)
Sem isso o CRM só registra os e-mails no log e ninguém recebe convite.

| Variável | Valor sugerido |
|---|---|
| `EMAIL_DRIVER` | `smtp` |
| `EMAIL_SMTP_HOST` / `EMAIL_SMTP_PORT` | Do provedor (Google Workspace: `smtp.gmail.com` / `465`) |
| `EMAIL_SMTP_USER` / `EMAIL_SMTP_PASSWORD` | Conta de envio e senha de app (segredo) |
| `EMAIL_FROM_ADDRESS` / `EMAIL_FROM_NAME` | Ex.: `crm@dosesaudavel.com` / `CRM Dose Saudável` |

### Login com Google e sincronização de Gmail e Agenda
Útil se a equipe usa Google Workspace. Exige criar um projeto OAuth no Google Cloud
Console com as URLs de retorno abaixo.

| Variável | Valor |
|---|---|
| `AUTH_GOOGLE_ENABLED` | `true` |
| `AUTH_GOOGLE_CLIENT_ID` / `AUTH_GOOGLE_CLIENT_SECRET` | Do Google Cloud Console (o secret é segredo) |
| `AUTH_GOOGLE_CALLBACK_URL` | `${SERVER_URL}/auth/google/redirect` |
| `AUTH_GOOGLE_APIS_CALLBACK_URL` | `${SERVER_URL}/auth/google-apis/get-access-token` |
| `MESSAGING_PROVIDER_GMAIL_ENABLED` | `true` para sincronizar e-mails |
| `CALENDAR_PROVIDER_GOOGLE_ENABLED` | `true` para sincronizar agenda |

Os equivalentes `AUTH_MICROSOFT_*` só importam se a equipe usar Microsoft 365.

### IA (opcional)
`ANTHROPIC_API_KEY`, `OPENAI_API_KEY` etc. Podem ser preenchidas depois pelo painel
**Admin Panel > Config Variables**, sem mexer no `.env`.

### Já vêm com padrão seguro (não precisa definir)
| Variável | Padrão | Por quê está ok |
|---|---|---|
| `IS_MULTIWORKSPACE_ENABLED` | `false` | Um único workspace, o da Dose |
| `IS_WORKSPACE_CREATION_LIMITED_TO_SERVER_ADMINS` | `true` | Ninguém de fora cria workspaces |
| `SIGN_IN_PREFILLED` | `false` | Não mostrar credenciais de demonstração |
| `AUTH_PASSWORD_ENABLED` | `true` | Login por e-mail e senha continua disponível |
| `IS_CONFIG_VARIABLES_IN_DB_ENABLED` | `true` | Permite ajustar variáveis pelo painel de admin |

### Não se aplicam à Dose
`IS_BILLING_ENABLED`, `BILLING_*`, `SUPPORT_*`, `CLOUDFLARE_*`, `ENTERPRISE_KEY`,
`PEOPLE_DATA_LABS_API_KEY`, `CALENDAR_BOOKING_PAGE_ID`, `CLICKHOUSE_URL`,
`EMAILING_DOMAIN_DRIVER` e `AWS_SES_*`/`RESEND_API_KEY` (campanhas de e-mail marketing;
reavaliar se a Dose quiser disparar campanhas pelo CRM). `SENTRY_*` e `CAPTCHA_*`
ficam para depois, se houver necessidade de monitoramento ou formulários públicos.

## 5. Passo a passo de deploy (VPS + Docker Compose)

**Servidor mínimo:** 2 vCPU, 4 GB de RAM (8 GB recomendados), 40 GB de disco, Ubuntu
LTS com Docker e o plugin Compose instalados.

1. **DNS:** criar um registro `A` para o subdomínio do CRM apontando para o IP do servidor.
2. **Arquivos:** no servidor, copiar `packages/twenty-docker/docker-compose.yml` e
   `packages/twenty-docker/.env.example` para uma pasta (ex.: `/opt/crm-dose`) e renomear
   o segundo para `.env`.
3. **Imagem (`TAG`):** o código do repositório é a 2.74.0, mas a imagem oficial mais nova
   publicada em 17/12/2026 é a `v2.73.0`.
   - Enquanto não houver customização da Dose, use a imagem oficial com versão fixa
     (`TAG=v2.73.0`, ou `v2.74.0` quando sair). **Nunca `latest`**, para não atualizar sem querer.
   - Quando houver código próprio, gere a imagem a partir do repositório com
     `packages/twenty-docker/twenty/Dockerfile`, publique num registro privado (ex.: GitHub
     Container Registry) e troque `image:` no compose.
   - Não volte para uma versão mais antiga depois que o banco já rodou numa mais nova:
     as migrações não têm volta automática.
4. **Preencher o `.env`:** `SERVER_URL`, descomentar e gerar `PG_DATABASE_PASSWORD` e
   `ENCRYPTION_KEY` (seção 3). Depois, as recomendadas da seção 4.
5. **HTTPS:** colocar um proxy reverso na frente da porta 3000 (Caddy é o mais simples,
   pois emite o certificado sozinho). Restringir a porta 3000 ao `localhost` no compose
   (`"127.0.0.1:3000:3000"`) para que o acesso seja só via HTTPS.
6. **Subir:** `docker compose up -d`. Na primeira vez o `server` cria o banco e roda as
   migrações; aguarde `docker compose ps` mostrar `server` como `healthy`.
7. **Primeiro acesso:** abrir o `SERVER_URL`, criar a conta de administrador e o workspace
   da Dose Saudável.
8. **Backup:** agendar `pg_dump` diário do serviço `db` para fora do servidor e copiar o
   volume `server-local-data` (anexos) se `STORAGE_TYPE=local`. Testar a restauração uma vez.

**Atualizar de versão:** mudar `TAG`, fazer backup, `docker compose pull && docker compose up -d`.
O `server` roda as migrações sozinho ao iniciar.

## 6. Opções de hospedagem

| Opção | Prós | Contras |
|---|---|---|
| **VPS + Docker Compose** (Hetzner, DigitalOcean, Contabo, AWS Lightsail…) | Mais barato e simples; é o caminho oficial do Twenty | A Dose cuida de backup, atualizações e segurança do servidor |
| **Plataforma gerenciada** (Railway, Render…) | Sem servidor para manter; Postgres e Redis gerenciados | Custo maior; quatro serviços para configurar; variáveis cadastradas no painel da plataforma |
| **Kubernetes** (`packages/twenty-docker/helm` e `k8s/`) | Escala e alta disponibilidade | Complexo demais para um CRM de uma empresa só |
| **Twenty Cloud** (twenty.com) | Zero infraestrutura | Não roda o código deste repositório; customizações ficam limitadas ao que o produto permite |

Vercel e Supabase não servem para hospedar o CRM inteiro: o Twenty precisa de processos
contínuos (`server` e `worker`) e de Redis. Um Postgres gerenciado (inclusive Supabase)
pode substituir o serviço `db`, trocando as variáveis `PG_DATABASE_*`.
