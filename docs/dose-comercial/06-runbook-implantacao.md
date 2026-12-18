# Runbook de implantação do CRM Comercial (Twenty na VPS da Dose)

17/12/2026 · Para o Raphael e o Vitor executarem. Nada deste runbook foi executado na VPS. O agente só prepara e confere.

Base: `packages/twenty-docker/` (Docker Compose oficial), [docs-dose/09](../../docs-dose/09-self-host-e-operacao.md) e o app `dose-apps/comercial`.

## 0. Antes de começar

| Item | Situação em 17/12 | Dono |
|---|---|---|
| Provedor e tamanho da VPS | A definir | Vitor |
| Subdomínio do CRM (ex.: `crm.<domínio da Dose>`) | A definir | Raphael e Vitor |
| Versão da imagem (`TAG`) | O repo é 2.74.0, mas a imagem mais nova publicada em 17/12 era `v2.73.0`. Usar `v2.73.0` até sair a 2.74; o app exige `>=2.73.0` | Raphael |
| Modelo do CRM | 0.2.0 na `main` (PR 7, mesclado em 17/12) | Raphael |
| Front na Cloudflare | Opcional: a imagem do server já serve o front. Se usar a Cloudflare, `REACT_APP_SERVER_BASE_URL` aponta para o `SERVER_URL` abaixo | Raphael |

## 1. Máquina

- Linux (Ubuntu 24.04 LTS), **mínimo 2 vCPU e 4 GB de RAM** (a doc do Twenty pede 2 GB; o worker, o Postgres e o Redis juntos pedem folga), 40 GB de disco SSD.
- Docker Engine e o plugin `docker compose`.
- Portas abertas só 80 e 443. A 3000 fica só para o proxy local. Postgres (5432) e Redis (6379) nunca expostos.
- Fuso: `America/Sao_Paulo`.
- Usuário sem root para o deploy; acesso SSH só por chave.

## 2. Subir o Twenty

1. Copiar `packages/twenty-docker/docker-compose.yml` e `.env.example` para `/opt/twenty/` na VPS.
2. Criar `/opt/twenty/.env` a partir do exemplo. **Só os nomes estão aqui; os valores ficam no servidor e no cofre, nunca no git:**

| Variável | Valor esperado |
|---|---|
| `TAG` | Versão fixa (ex.: `v2.73.0`), nunca `latest` |
| `SERVER_URL` | `https://<subdomínio do CRM>` |
| `PG_DATABASE_PASSWORD` | Gerar com `openssl rand -hex 32` (sem caractere especial) |
| `ENCRYPTION_KEY` | Gerar com `openssl rand -base64 32`. Guardar no cofre: perdeu a chave, perdeu os tokens |
| `STORAGE_TYPE` | `local` no começo; `s3` quando houver bucket |
| `IS_MULTIWORKSPACE_ENABLED` | `false` (um workspace só) |
| `EMAIL_DRIVER`, `EMAIL_SMTP_*`, `EMAIL_FROM_*` | Opcional; sem isso convites saem só por link |

3. `docker compose up -d` e acompanhar `docker compose logs -f server` até o healthcheck responder em `/healthz`. Na primeira subida o entrypoint cria o banco, roda as migrações e registra os crons.
4. Conferir os 4 serviços de pé: `server`, `worker`, `db`, `redis`. **Sem o worker não há webhook nem workflow.**

## 3. Domínio e HTTPS

- DNS: registro A do subdomínio para o IP da VPS.
- Proxy reverso com certificado automático (Caddy é o mais simples: `reverse_proxy localhost:3000`), ou Cloudflare Tunnel, que dispensa abrir porta.
- Conferir que `SERVER_URL` é exatamente o endereço com `https://`.

## 4. Backup e atualização

- **Backup diário** (crontab às 3h):
  `docker compose exec -T db pg_dump -U postgres default | gzip > /opt/backup/twenty_$(date +%F).sql.gz`
  Copiar para fora da VPS (bucket ou outro servidor) e guardar 30 dias. Com `STORAGE_TYPE=local`, fazer backup também do volume `server-local-data`.
- **Teste de restauração** uma vez por mês em outra máquina.
- **Atualizar a versão:** `pg_dumpall` → `docker compose down` → trocar `TAG` no `.env` → `docker compose up -d` → `docker compose exec server yarn command:prod upgrade:status --failed-only`. Nunca pular o backup.

## 5. Workspace e pessoas

1. Abrir o `SERVER_URL`, criar o primeiro usuário (Raphael, administrador) e o workspace **Dose Comercial**.
2. Criar o papel **Vendedor** em Settings → Roles:
   - lê e edita Pessoa, Oportunidade, Evento e Compra;
   - **não apaga** registro;
   - não edita os campos que vêm do Supabase ou do n8n (`id*`, `org*`, `jor*`, `eng*`, `qua*` exceto `quaAjusteManual` e `quaMotivoAjuste`, `trx*`, `prd*`, `plt*`, `ctl*`, e Evento e Compra inteiros). Permissão por campo existe; por linha é do plano Organization;
   - sem exportação de CSV.
3. Convidar Thiago e Giovanni com o papel Vendedor. Eles viram o "Responsável" das oportunidades.
4. A Marina não recebe acesso (não opera o CRM).

## 6. Instalar o app do modelo

Na máquina de quem administra, nunca na VPS por SSH:

```bash
cd dose-apps/comercial
npm install
npm install -g twenty                       # CLI, uma vez
node scripts/gerar-modelo.mjs && npm run typecheck
twenty auth login --url https://<subdomínio do CRM> --name vps
twenty remote use vps
twenty app plan                             # mostra o que vai mudar, sem aplicar
twenty app apply --create                   # só na primeira vez; depois: twenty app apply
```

Cuidados:
- **`twenty app apply` apaga** no workspace o que sumiu do modelo (o `--prune` é o padrão). Sempre ler o `plan` antes. Se aparecer remoção que não foi decidida, parar.
- Fazer primeiro numa instância de teste (Docker Compose local com a mesma `TAG`), depois na VPS.

O que conferir na tela depois do apply:
- Pessoa e Oportunidade com os campos das categorias; objetos **Evento da jornada** e **Compra** no menu.
- View **Pipeline Comercial** com as etapas Nova → Contatada → Conectada → Proposta recebida → Link enviado → Ganha / Perdida.
- View **Leads por faixa** (A–E), **Todos os eventos**, **Todas as compras**.
- Regras de validação: marcar uma oportunidade como Perdida sem motivo deve ser recusado; ajuste de score sem motivo, ou fora de −20 a +20, também.
- Campos únicos: criar duas compras com o mesmo `idTransacao` deve falhar.

## 7. Chave de API da integração

- Criada pelo Raphael em Settings → APIs & Webhooks, com nome `integ-n8n` e um papel só com o que a integração escreve. Uma segunda chave, `migracao-ghl`, só durante a carga, e revogada depois.
- Guardar no **Supabase Vault** e na credencial do n8n. Nunca em arquivo, nota ou chat.
- O webhook de saída do CRM (etapa, ganho, perda) usa segredo HMAC; o mesmo segredo vai para a credencial do n8n.

## 8. Pronto quando

- [ ] `/healthz` responde por HTTPS no subdomínio.
- [ ] Backup do dia existe fora da VPS e uma restauração foi testada.
- [ ] Workspace com Raphael (admin), Thiago e Giovanni (Vendedor).
- [ ] App `Dose Comercial` aplicado, conferido na tela e com a versão do modelo anotada em `04-decisoes.md`.
- [ ] Chave `integ-n8n` criada e guardada no Vault.
- [ ] Próximo passo: fluxos do [07-integracao-n8n.md](07-integracao-n8n.md), começando pelo piloto em sombra.

Não houve instância de teste disponível nesta sessão, então `twenty app plan` e `apply` ainda não foram rodados contra um servidor.
