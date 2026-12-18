# 09 — Instalação própria, operação, desenvolvimento local, importação e exportação

> Versão analisada: **Twenty 2.74.0** (`packages/twenty-server/src/engine/core-modules/upgrade/constants/twenty-current-version.constant.ts`). Licença AGPL-3.0: se você **modificar** o código e oferecer o sistema pela rede a terceiros, precisa disponibilizar o código modificado. Uso interno sem modificação não traz essa obrigação prática.

## 1. Docker Compose (caminho oficial)
Arquivo `packages/twenty-docker/docker-compose.yml`, com quatro serviços:

| Serviço | Imagem | Papel |
|---|---|---|
| `server` | `twentycrm/twenty:${TAG}` | API e front (porta 3000), healthcheck em `/healthz`; roda migrações e registra os crons ao subir |
| `worker` | a mesma imagem, com `yarn worker:prod` | Filas: webhooks, workflows, sincronização de e-mail. **Obrigatório.** |
| `db` | `postgres:16` | Dados (a v2.34+ exige Postgres ≥ 15) |
| `redis` | `redis:8` com `noeviction` | Fila e cache |

O entrypoint (`packages/twenty-docker/twenty/entrypoint.sh`) faz, nesta ordem: init do banco se for novo → cache flush → `upgrade` (migrações) → `cron:register:all`.

### Variáveis essenciais
Fonte: `packages/twenty-docker/.env.example`. A referência completa, com cerca de 144 variáveis, está em `packages/twenty-server/src/engine/core-modules/twenty-config/config-variables.ts`.

| Variável | Para quê |
|---|---|
| `TAG` | versão da imagem; **fixe uma versão**, nunca use `latest` em produção |
| `SERVER_URL` | URL pública (afeta OAuth, MCP e links) |
| `PG_DATABASE_*` / `PG_DATABASE_URL` | Postgres |
| `REDIS_URL` | Redis |
| `ENCRYPTION_KEY` | chave de criptografia (gere com `openssl rand -base64 32`). `APP_SECRET` é legado. **Perdeu a chave, perdeu os tokens.** |
| `STORAGE_TYPE=local\|s3` + `STORAGE_S3_*` | arquivos e anexos |
| `EMAIL_DRIVER=smtp`, `EMAIL_SMTP_*`, `EMAIL_FROM_*` | e-mails do sistema |
| `AUTH_GOOGLE_*`, `MESSAGING_PROVIDER_GMAIL_ENABLED`, `CALENDAR_PROVIDER_GOOGLE_ENABLED` (e `AUTH_MICROSOFT_*`) | login e sincronização |
| `IS_MULTIWORKSPACE_ENABLED` | `false` (padrão) = um único workspace |
| `LOGIC_FUNCTION_TYPE` | `LOCAL` ou `LAMBDA` para rodar logic functions de apps |
| `IS_CONFIG_VARIABLES_IN_DB_ENABLED` | `true` = muitas variáveis podem ser editadas em Settings → Admin Panel |

> **Segredos (regra DOSE):** `.env` real fica só no servidor ou no cofre, nunca no Git nem em doc.

### Quais `.env.example` importam
| Arquivo | Uso na Dose |
|---|---|
| `packages/twenty-docker/.env.example` | **Base do `.env` da VPS** |
| `packages/twenty-server/.env.example` | Só catálogo das variáveis opcionais (e dev local) |
| `packages/twenty-front/.env.example` | Só dev local; na VPS o front vem na imagem. Na Cloudflare, ver `REACT_APP_SERVER_BASE_URL` |
| `twenty-e2e-testing`, `twenty-website`, `twenty-apps/public/call-recorder` | Não se aplicam |

As variáveis de e-mail e de Google acima não vêm ligadas no compose: acrescente as linhas no
`environment:` do `server` **e** do `worker` (já estão lá comentadas). URLs de retorno do OAuth
Google: `${SERVER_URL}/auth/google/redirect` e `${SERVER_URL}/auth/google-apis/get-access-token`.
Chaves de IA (`ANTHROPIC_API_KEY` etc.) podem ser postas depois pelo Admin Panel.

Já têm padrão certo para a Dose (não definir): `IS_MULTIWORKSPACE_ENABLED=false`,
`IS_WORKSPACE_CREATION_LIMITED_TO_SERVER_ADMINS=true`, `SIGN_IN_PREFILLED=false`,
`AUTH_PASSWORD_ENABLED=true`, `IS_CONFIG_VARIABLES_IN_DB_ENABLED=true`.

Não se aplicam: `IS_BILLING_ENABLED`/`BILLING_*`, `SUPPORT_*`, `CLOUDFLARE_*` (domínios
personalizados de workspace), `ENTERPRISE_KEY`, `PEOPLE_DATA_LABS_API_KEY`,
`CALENDAR_BOOKING_PAGE_ID`, `CLICKHOUSE_URL`. `EMAILING_DOMAIN_DRIVER`, `AWS_SES_*` e
`RESEND_API_KEY` só se a Dose for disparar campanhas de e-mail pelo CRM.

### Documentação de instalação
- `packages/twenty-docs/developers/self-host/capabilities/docker-compose.mdx`: mínimo de 2 GB de RAM, instalação com um único comando (`packages/twenty-docker/scripts/install.sh`), SSL e backup.
- `.../setup.mdx`: OAuth, SMTP, S3, multi-workspace e jobs.
- `.../security.mdx`: **instância privada por padrão** (Tailscale, Cloudflare Tunnel ou proxy), paths públicos e checklist.
- `.../key-rotation.mdx`, `.../troubleshooting.mdx`.
- Alternativas da comunidade (sem suporte oficial): Helm em `packages/twenty-docker/helm/twenty/`, k8s/Terraform em `packages/twenty-docker/k8s/` e Podman em `packages/twenty-docker/podman/`.

## 2. Backup e upgrade
- **Backup diário:**
  ```bash
  docker exec twenty-db-1 pg_dump -U postgres default > backup_$(date +%F).sql
  ```
  Agende com crontab e guarde **fora do servidor**. O volume `server-local-data` também precisa de backup quando `STORAGE_TYPE=local`.
- **Upgrade** (`.../self-host/capabilities/upgrade-guide.mdx`):
  1. `pg_dumpall`.
  2. `docker compose down`.
  3. Trocar `TAG` no `.env`.
  4. `docker compose up -d`.
  - Diagnóstico: `yarn command:prod upgrade:status --failed-only`.
  - Upgrade direto entre versões a partir da 1.23. A v2.5+ tem um backfill de criptografia lento na primeira subida.
- **O que a exportação não leva:** workflows, dashboards e configurações (`user-guide/data-migration/how-tos/export-faq.mdx`). O backup do Postgres leva tudo.

## 3. Desenvolvimento local (contribuir ou testar)
- Node `^26.5.1` (raiz `package.json`) e Yarn 4 via Corepack (`npm` bloqueado).
- `bash packages/twenty-utils/setup-dev-env.sh` sobe Postgres e Redis, cria os bancos e copia os `.env`. Aceita `--docker`, `--reset` e `--down`.
- `yarn start` sobe front (3001), server (3000) e worker.
- Testes e lint: veja `CLAUDE.md` na raiz (`npx nx test twenty-server`, `npx nx lint:diff-with-main ...`).
- Guia: `packages/twenty-docs/developers/contribute/capabilities/local-setup.mdx`.
- **Para só usar o CRM, não precisa do dev local.** O Docker Compose basta. Dev local é para mexer no código do Twenty.

## 4. Importar e exportar dados
- **Importação pela tela:** menu ⋮ do objeto → Import, ou Cmd+K → "import".
  - Passos: Upload → Sheet → Header → **Match columns** → Validation → Import. Faz **upsert** automático.
  - Formatos: CSV (`,` ou `;`) e XLSX, com no máximo **10.000 linhas por arquivo**. Acima disso, use a API em lote.
  - Doc: `packages/twenty-docs/user-guide/data-migration/` (inclui migração de outros CRMs).
- **Duplicidade:** Person é único por e-mail principal e Company por domínio; um campo personalizado pode ser marcado como Unique. Registro na lixeira com a mesma chave é **restaurado**.
- **Merge:** selecione de 2 a 9 registros → Cmd+K → Merge.
- **Exportação:** "Export View" leva as colunas e os filtros da view atual e exige a permissão Export CSV. A exportação completa do workspace fica no Admin Panel.

## 5. Permissões, SSO e multi-workspace
- Roles com permissões por objeto, por campo e **por linha** (row-level é do plano Organization). As flags estão em `packages/twenty-shared/src/constants/PermissionFlagType.ts`.
- **SSO** SAML/OIDC: `user-guide/permissions-access/`.
- **Multi-workspace:** `IS_MULTIWORKSPACE_ENABLED=true` + DNS curinga `*.dominio`. Configure só pelo `.env`.

## 6. Mapa dos pacotes (`packages/`)
| Pacote | O que é |
|---|---|
| `twenty-server` | Backend NestJS: API, metadados, workflows, webhooks, MCP |
| `twenty-front` | App React 19 |
| `twenty-shared` | Tipos e utilitários comuns (enums de campo, workflow, permissões) |
| `twenty-ui` | Biblioteca de componentes |
| `twenty-sdk` / `twenty-cli` / `twenty-client-sdk` | Apps como código, CLI e cliente da API |
| `twenty-apps` | Apps oficiais (`public/`), exemplos e o app interno real-estate |
| `twenty-agent-skills` / `twenty-claude-skills` | Skills para agentes (apps, MCP, apresentação de registros) |
| `twenty-docker` | Compose, Helm, k8s, Podman, entrypoint |
| `twenty-docs` | Documentação Mintlify (em inglês na raiz; `pt/` é a tradução) |
| `twenty-zapier` | Integração Zapier |
| `twenty-emails` | Templates de e-mail do sistema |
| `twenty-companion` | App desktop (Electron) para reuniões e gravação |
| `twenty-e2e-testing` | Testes Playwright |
| `twenty-website` | Site institucional |
| `twenty-utils`, `twenty-oxlint-rules`, `twenty-front-component-renderer` | Utilitários internos |
| `create-twenty-app` | **Aposentado**; use `twenty app init` |

Curiosidade: `packages/twenty-front/src/modules/salesfarce/` é um **tema-paródia do Salesforce** (badge e tema visual). Não é integração com o Salesforce.
