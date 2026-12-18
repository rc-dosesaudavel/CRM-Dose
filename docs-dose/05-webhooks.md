# 05 — Webhooks (saída e entrada)

> Código: `packages/twenty-server/src/engine/metadata-modules/webhook/`. Doc oficial: `packages/twenty-docs/developers/extend/webhooks.mdx`.
> **A doc oficial está desatualizada em relação ao código** quanto ao payload e às retentativas. Este arquivo segue o **código** da versão 2.74.0.

## 1. Webhook de saída (o Twenty avisa outro sistema)

### Como criar
- **Pela tela:** Settings → Developers → Webhooks.
- **REST:** `POST /rest/webhooks` (e GET, PATCH e DELETE em `/rest/webhooks/:id`).
- **GraphQL** (`/metadata`): `createWebhook` e `deleteWebhook`.

Campos da entidade (`entities/webhook.entity.ts`):

| Campo | Observação |
|---|---|
| `targetUrl` | URL que recebe o POST (ex.: um webhook do n8n) |
| `operations` | lista de eventos; padrão `['*.*']` |
| `secret` | se não for informado, é gerado (32 bytes em hex) |
| `roleId` | **obrigatório**. O webhook só recebe eventos de objetos que essa role pode ler. Webhook sem role é ignorado. |
| `description` | texto livre |

### Eventos
- Formato `{objetoSingular}.{ação}`. As ações estão em `engine/workspace-event-emitter/enums/database-event-action.ts`: `created`, `updated`, `deleted` (lixeira), `destroyed` (apagado de vez), `restored` e `upserted`.
- Exemplos: `person.created`, `opportunity.updated`, `company.deleted`.
- Curingas: `*.created`, `opportunity.*` e `*.*`. O evento `workflowRun.updated` **só** chega a quem o assina pelo nome exato.
- Também existem eventos de esquema no formato `metadata.{nome}.{operação}`.

> **Ganho e perda:** não há evento "opportunity.won". Assine `opportunity.updated` e, no receptor, verifique `updatedFields` contém `stage` **e** `record.stage == 'WON'`. Outra opção é usar um workflow interno (veja [08-workflows.md](08-workflows.md)) que só chama o sistema externo quando isso acontece.

### Payload real (código)
Tipo em `types/webhook-job-data.type.ts`; o `record` é montado em `utils/transform-event-to-webhook-event.ts`.
```json
{
  "targetUrl": "https://...",
  "eventName": "opportunity.updated",
  "workspaceId": "uuid",
  "webhookId": "uuid",
  "eventDate": "2026-12-17T12:00:00.000Z",
  "eventId": "uuid",
  "objectMetadata": { "id": "uuid", "nameSingular": "opportunity" },
  "record": { "id": "...", "name": "...", "stage": "WON", "amount": { "amountMicros": 1997000000, "currencyCode": "BRL" } },
  "updatedFields": ["stage"],
  "workspaceMemberId": "uuid (quando existe)",
  "apiKeyId": "uuid (quando a mudança veio da API)"
}
```
- Nas exclusões, `record` traz o estado anterior.
- `apiKeyId` e `userId` permitem **evitar loop**: ignore o evento quando a mudança veio da própria chave da integração.

### Segurança: validar a assinatura
Cabeçalhos enviados quando há segredo (`jobs/call-webhook.job.ts`):
- `X-Twenty-Webhook-Timestamp`: epoch em milissegundos
- `X-Twenty-Webhook-Signature`: `hex(HMAC_SHA256(secret, "{timestamp}:{JSON do corpo}"))`
- `X-Twenty-Webhook-Nonce`: 16 bytes em hex, para evitar replay (a doc não cita)

Validação em Node, por exemplo num Code node do n8n:
```js
const crypto = require('crypto');
const ts = headers['x-twenty-webhook-timestamp'];
const expected = crypto.createHmac('sha256', SECRET).update(`${ts}:${rawBody}`).digest('hex');
const ok = crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(headers['x-twenty-webhook-signature']));
// rejeite também se |agora - ts| > 5 min
```
Use o **corpo bruto** exatamente como chegou. Re-serializar o JSON pode mudar a ordem das chaves e quebrar a assinatura.

### Entrega, falhas e limites — leia antes de depender de webhook
- POST JSON com **timeout de 5 s**. Há proteção contra SSRF: URLs de IP interno ou localhost são bloqueadas, então o receptor precisa ser público.
- Só respostas **2xx** contam como sucesso. O resultado fica registrado como `WEBHOOK_RESPONSE_EVENT`.
- **Na prática, não há retentativa.** O job tem `retryLimit: 3`, mas `callWebhook` captura o erro e não o relança. Se o receptor estiver fora do ar, **o evento se perde**.
- **Limite de 60 chamadas por minuto por workspace** (`WEBHOOK_CALL_RATE_LIMITING_*`). O excesso é **descartado** com o aviso "Dropped N webhook calls" (`jobs/webhook-rate-limit.service.ts`).

**Padrão profissional recomendado:**
1. O receptor responde 200 na hora e enfileira o evento (ex.: n8n → fila ou tabela no Supabase).
2. Processa de forma **idempotente**, usando `eventId` como chave.
3. Roda uma **reconciliação periódica** (cron) que lê pela API `updatedAt > última sincronização`, para cobrir eventos perdidos.
4. Em importações em massa, desative webhooks ou aceite que haverá descarte acima de 60 por minuto.

## 2. Webhook de entrada (outro sistema avisa o Twenty)

| Opção | URL | Quando usar |
|---|---|---|
| **Gatilho de workflow** | `POST` ou `GET {SERVER_URL}/webhooks/workflows/{workspaceId}/{workflowId}` | Formulário, checkout ou plataforma de vendas mandando um evento → criar ou atualizar registros sem código. Autenticação opcional por API key. No POST, é preciso declarar o `expectedBody`. |
| **Chamar a API REST** | `/rest/...` com Bearer | Quando o sistema de origem (n8n) já transforma os dados |
| **Rota HTTP de app** | `{SERVER_URL}/s/{path}` | Lógica personalizada versionada, como validar o HMAC de uma plataforma ou mapear um payload complexo. Recebe `rawBody`. Veja [07](07-integracoes-nativas-e-apps.md). |

Código do gatilho: `packages/twenty-server/src/engine/core-modules/workflow/controllers/workflow-trigger.controller.ts`. Guia: `packages/twenty-docs/user-guide/workflows/how-tos/connect-to-other-tools/set-up-a-webhook-trigger.mdx`.

## 3. Webhooks internos de provedores (não mexer)
- `/webhooks/google/*` e `/webhooks/microsoft/*`: sincronização de e-mail e calendário (desligado por padrão).
- `/webhooks/messaging/ses|resend`: campanhas de e-mail.
