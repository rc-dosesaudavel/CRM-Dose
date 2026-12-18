# 01 — Visão geral e glossário (conceito de CRM → onde fica no Twenty)

## O que é este repositório
O **Twenty** é um CRM open source (AGPL-3.0, versão 2.74.0), concorrente do Salesforce e do HubSpot. **Não é código do Salesforce.** O repositório é um monorepo Nx/Yarn 4:
- **Backend:** NestJS + TypeORM + PostgreSQL + Redis + GraphQL (`packages/twenty-server`).
- **Frontend:** React 19 (`packages/twenty-front`).

A ideia central do Twenty é ser um **CRM que se modela e versiona como código**: objetos, campos, views, roles e automações podem ser criados pela tela, pela API de metadados ou pelo SDK de apps, e as APIs se ajustam sozinhas ao modelo.

## Glossário
Tabela de tradução entre o vocabulário do CRM (o que usamos no GHL e no HubSpot) e o do Twenty.

| Conceito (GHL / HubSpot / Salesforce) | No Twenty | Doc DOSE |
|---|---|---|
| Contato | **Person** (objeto padrão) | [02](02-modelo-de-dados.md) |
| Lead | Não existe objeto. É um Person com um SELECT `lifecycleStage` (ou um objeto personalizado) | [02 §5](02-modelo-de-dados.md) |
| Empresa / Conta | **Company** | [02](02-modelo-de-dados.md) |
| Negócio / Deal / Oportunidade | **Opportunity** | [03](03-pipelines-ganho-perda.md) |
| Pipeline | View **KANBAN** agrupada por um campo SELECT | [03](03-pipelines-ganho-perda.md) |
| Etapa do pipeline | Opção do SELECT `stage` | [03](03-pipelines-ganho-perda.md) |
| Ganho / Perdido | Não é nativo. Adicione `WON` e `LOST` ao `stage`, mais os campos `lostReason`, `wonAt` e `lostAt` | [03 §3](03-pipelines-ganho-perda.md) |
| Campo personalizado | Field metadata (25 tipos) | [02 §3](02-modelo-de-dados.md) |
| Tag | Não é nativo. Use um campo **MULTI_SELECT** `tags` (ou ARRAY, ou um objeto Tag N:N) | [02 §4](02-modelo-de-dados.md) |
| Objeto personalizado | Custom object (tela, API ou `defineObject`) | [02](02-modelo-de-dados.md) |
| Lista / Segmento | View com filtros salvos; para e-mail, Lists de campanha | [02 §6](02-modelo-de-dados.md), [07](07-integracoes-nativas-e-apps.md) |
| Tarefa / Atividade | **Task** e **Note** (ligadas por TaskTarget e NoteTarget); histórico em **TimelineActivity** | [02](02-modelo-de-dados.md) |
| Dono / Responsável | Relação com **WorkspaceMember** (`owner`, `accountOwner`, `assignee`) | [02](02-modelo-de-dados.md) |
| Automação / Workflow | **Workflows** nativos (gatilhos + ações) | [08](08-workflows.md) |
| API key | Settings → Developers → API (com uma **Role** obrigatória) | [04](04-api-rest-graphql.md) |
| Webhook de saída | Settings → Developers → Webhooks (com HMAC; **sem retentativa**) | [05](05-webhooks.md) |
| Webhook de entrada | Gatilho de workflow `/webhooks/workflows/...` ou a API REST | [05 §2](05-webhooks.md) |
| MCP | O próprio Twenty expõe `/mcp` | [06](06-mcp-e-ia.md) |
| Integrações / Marketplace | **Apps** (`twenty-apps/public`), Zapier e API | [07](07-integracoes-nativas-e-apps.md) |
| Permissões | Roles: por objeto, por campo e por linha | [02 §7](02-modelo-de-dados.md), [09 §5](09-self-host-e-operacao.md) |
| Dashboard / Relatório | Dashboards nativos (gráficos de agregação, pizza, barra e linha) | [03](03-pipelines-ganho-perda.md) |
| Importar CSV | Import com upsert, até 10 mil linhas por arquivo | [09 §4](09-self-host-e-operacao.md) |
| E-mail marketing | Email Campaigns nativas (limite de 1.000 por dia) | [07 §2](07-integracoes-nativas-e-apps.md) |

## Arquitetura em uma imagem
```
 Navegador (React, :3001 dev / :3000 prod)
        │ GraphQL
 ┌──────▼──────────────── twenty-server (NestJS, :3000) ─────────────────┐
 │ /graphql /rest  → registros     /metadata /rest/metadata → esquema    │
 │ /mcp → agentes  /webhooks/workflows → entrada  /s/* → rotas de apps   │
 └──────┬──────────────────────────────┬─────────────────────────────────┘
        │                              │ eventos → fila (Redis)
   PostgreSQL                    worker: webhooks de saída, workflows,
   (schema por workspace)        sync de e-mail/calendário, crons
```

## Onde está a documentação oficial
`packages/twenty-docs/` (Mintlify). Use as pastas em inglês da raiz; `pt/` é a tradução.
- `user-guide/`: uso do produto (data-model, views-pipelines, workflows, ai, permissions-access, data-migration, dashboards, email-campaigns, calendar-emails, settings, billing).
- `developers/extend/`: `api.mdx`, `webhooks.mdx`, `oauth.mdx` e `apps/` (SDK).
- `developers/self-host/`: instalação, upgrade, segurança.
- Online: https://docs.twenty.com (há também um MCP de docs em `https://docs.twenty.com/mcp`).
