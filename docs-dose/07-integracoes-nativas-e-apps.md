# 07 — Integrações nativas e Apps (extensões como código)

## 1. E-mail e calendário

| Item | Onde |
|---|---|
| Conta conectada (tokens criptografados) | `packages/twenty-server/src/engine/metadata-modules/connected-account/entities/connected-account.entity.ts` |
| Provedores | `google`, `microsoft`, `imap_smtp_caldav`, `oidc`, `saml`, `email_group`, `app` (`packages/twenty-shared/src/types/ConnectedAccountProvider.ts`) |
| Canal de mensagens | `.../metadata-modules/message-channel/`. Política de **criação automática de contatos**: `SENT_AND_RECEIVED`, `SENT` ou `NONE`; excluir e-mails pessoais ou de grupo |
| Drivers | e-mail: `modules/messaging/message-import-manager/drivers/` (gmail, microsoft, imap, smtp); calendário: `modules/calendar/calendar-event-import-manager/drivers/` (google, microsoft, caldav) |
| Criação automática de pessoa e empresa | `modules/contact-creation-manager/` |
| Doc do usuário | `packages/twenty-docs/user-guide/calendar-emails/` |

**Em instalação própria**, é preciso configurar OAuth (`AUTH_GOOGLE_*`, `MESSAGING_PROVIDER_GMAIL_ENABLED`, `CALENDAR_PROVIDER_GOOGLE_ENABLED` e os equivalentes da Microsoft) **e** rodar os crons de sincronização (`cron:register:all`). Para IMAP, use `IS_IMAP_SMTP_CALDAV_ENABLED`. Veja [09-self-host-e-operacao.md](09-self-host-e-operacao.md).

> **Cuidado:** com `SENT_AND_RECEIVED`, todo e-mail recebido vira contato. Para a DOSE, prefira `SENT`, ou `NONE` com importação controlada.

## 2. Campanhas de e-mail nativas
- Envio em massa para **Lists** (List Members), com variáveis, envio de teste, agendamento, descadastro por tópicos e estatísticas (entregue, bounce, spam).
- Exige domínio verificado por DNS (drivers SES ou Resend). Limite padrão de **1.000 e-mails por dia** por workspace.
- Código: `packages/twenty-server/src/modules/emailing/`. Doc: `packages/twenty-docs/user-guide/email-campaigns/`.

## 3. Zapier
Pacote `packages/twenty-zapier` (v2.2.0).
- **Trigger:** "Record created/updated/deleted". Por baixo, cria um webhook no Twenty (`src/utils/triggers/triggers.utils.ts`).
- **Action:** "Create, Update or Delete Record" via GraphQL (`src/creates/crud_record.ts`).
- Autenticação por API key + `apiUrl`, para usar com instalação própria.

## 4. n8n e Make
Não existe conector no repositório. A integração é feita por **API REST + webhook**, que é o padrão que a DOSE já usa:
- **n8n → Twenty:** um nó HTTP Request para `/rest/...` com credencial Header Auth (`Authorization: Bearer ...`). Para criar campos, use `/rest/metadata/...`.
- **Twenty → n8n:** webhook de saída apontando para um Webhook node, com validação HMAC (veja [05-webhooks.md](05-webhooks.md)).
- **Instância privada:** ferramentas na nuvem não alcançam um Twenty atrás de VPN. A doc (`developers/self-host/capabilities/security.mdx`) recomenda n8n auto-hospedado na mesma rede, ou expor apenas `/webhooks` e `/rest`.

## 5. Apps oficiais (marketplace)
Em `packages/twenty-apps/public/`: allo, call-recorder, companion, discord, exa, fathom, fireflies, github, google-chat, granola, help-center, instagram, last-contact, linkedin, meet, messenger, people-data-labs, slack, teams, telegram e **whatsapp**.
- O app `whatsapp` deve ser estudado antes de integrar WhatsApp por fora (canal de inbox via `defineInboxChannel`/`defineMessagingProvider`). Ainda não foi analisado em detalhe; está listado em [PENDENTES.md](PENDENTES.md).
- Exemplos didáticos em `packages/twenty-apps/examples/`: hello-world, postcard, document-generator e media-notes.
- O app de referência mais completo de CRM é `packages/twenty-apps/internal/real-estate/`, com objetos, campos, pipeline, views e roles.

## 6. Apps: o CRM como código
É a forma recomendada para ter uma **estrutura de CRM reproduzível**: o modelo de dados, as views, as roles e a lógica ficam no Git e são aplicados em qualquer workspace (dev, staging, produção).

### Ferramentas
- **CLI** `twenty` (`packages/twenty-cli`, exige Node ≥ 24.5):
  - `twenty app init` cria o projeto.
  - `twenty auth login --url <SERVER_URL> --name dev --use` autentica.
  - `twenty app apply --create` aplica o app no workspace.
  - `twenty app dev` roda em modo de desenvolvimento.
  - Outros comandos: `app plan`, `app build`, `app publish`, `app install`, `app logs`, `app exec`, `doctor`.
  - Doc: `packages/twenty-docs/developers/extend/apps/operations/cli.mdx`.
- **SDK** `twenty-sdk/define` (`packages/twenty-sdk/src/sdk/define/`):
  - **Dados:** `defineObject`, `defineField`, `defineIndex`, `defineValidationRule`.
  - **Interface:** `defineView`, `definePageLayout`, `defineFrontComponent`, `defineNavigationMenuItem`, `defineCommandMenuItem`.
  - **Lógica:** `defineLogicFunction`, `defineWorkflow`, `defineEvent`.
  - **Acesso:** `defineRole`, `definePermissionFlag`.
  - **IA:** `defineAgent`, `defineSkill`, `defineMcpServer`.
  - **Conexões:** `defineConnectionProvider` (OAuth ou API key de serviços externos; credenciais em `serverVariables`).
- **Agent skills** (`packages/twenty-agent-skills`): `create-app`, `develop-app`, `manage-app` e `publish-app`. Instale com `npx skills add https://github.com/twentyhq/twenty/tree/agent-skills --skill '*'`.

### Gatilhos de logic functions
Doc: `packages/twenty-docs/developers/extend/apps/logic/logic-functions.mdx`.

| Gatilho | Uso |
|---|---|
| `httpRouteTriggerSettings` | Endpoint próprio em `/s/{path}`; recebe `rawBody`, ideal para validar o HMAC de uma plataforma de vendas |
| `cronTriggerSettings` | Rotina agendada (reconciliação, SLA) |
| `eventTriggerSettings` | Reage a mudanças de registro com uma condição. Exemplo: `stage == 'WON' and previous.stage != 'WON'` em `opportunity` |
| `toolTriggerSettings` | Expõe a função à IA, ao chat e ao MCP |
| `workflowActionTriggerSettings` | Vira um passo de workflow |

**Atenção:** em instalação própria, as logic functions só rodam com `LOGIC_FUNCTION_TYPE=LOCAL` ou `LAMBDA` (o padrão fora de dev é `DISABLED`).
