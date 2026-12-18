# 08 — Workflows (automações nativas)

> Fonte dos tipos: `packages/twenty-shared/src/workflow/`. Servidor: `packages/twenty-server/src/modules/workflow/`. Doc: `packages/twenty-docs/user-guide/workflows/`.
> Na tela: Automations → Workflows. Exige a permissão **Workflows**.

## 1. Gatilhos
União em `packages/twenty-shared/src/workflow/schemas/workflow-trigger-schema.ts`.

| Gatilho | Detalhe |
|---|---|
| `DATABASE_EVENT` | `objeto.ação`, com ações created, updated, deleted, destroyed, restored e upserted. Aceita `fields` (só dispara se esses campos mudarem) e um `filter`. O registro fica em `{{trigger.properties.after.campo}}`, ou em `before` nas exclusões. |
| `MANUAL` | Botão em modo Global, Single (um registro) ou Bulk (vários registros; exige Iterator) |
| `CRON` | DAYS, HOURS, MINUTES ou CUSTOM. **Sempre em UTC** (Brasília = UTC−3). |
| `WEBHOOK` | `GET` ou `POST {SERVER_URL}/webhooks/workflows/{workspaceId}/{workflowId}`; o POST exige o `expectedBody`; autenticação opcional por API key |
| `APP_EVENT` | Evento emitido por um app instalado |

> **Dica oficial:** evite "Record created" para registros criados **à mão**, porque o salvamento automático dispara antes do preenchimento. Prefira "updated" com o filtro do campo, ou um gatilho manual.

## 2. Ações
Enum em `packages/twenty-shared/src/workflow/types/WorkflowActionType.ts`.

| Grupo | Ações |
|---|---|
| Registros | `CREATE_RECORD`, `UPDATE_RECORD`, `DELETE_RECORD`, `UPSERT_RECORD`, `FIND_RECORDS`, `PICK_RECORD` |
| Fluxo | `FILTER`, `IF_ELSE`, `ITERATOR`, `DELAY`, `WAIT_FOR_EVENT`, `EMPTY` |
| Comunicação | `SEND_EMAIL`, `DRAFT_EMAIL`, `CREATE_CALENDAR_EVENT`, `SEND_CHAT_MESSAGE`, `FORM` (entrada humana) |
| Integração | `HTTP_REQUEST`, `CODE` (JavaScript), `LOGIC_FUNCTION`, `MCP_TOOL` |
| IA | `AI_AGENT`, `CLASSIFY` |

As implementações ficam em `packages/twenty-server/src/modules/workflow/workflow-executor/workflow-actions/`.

## 3. Execução, versões e custo
- **Versões:** rascunho, ativa e histórico (`capabilities/workflow-versions.mdx`). Editar uma versão ativa cria um rascunho novo.
- **Execuções:** objeto WorkflowRun, com status e reexecução (`capabilities/workflow-runs.mdx`).
- **Custo:** cada ação consome créditos (`capabilities/workflow-credits.mdx`).
- **Quem executa:** o worker (fila Redis). Sem o worker rodando, nenhum workflow executa.

## 4. Receitas úteis para o comercial
| Necessidade | Montagem |
|---|---|
| Marcar data de ganho | DATABASE_EVENT `opportunity.updated` (campo `stage`) → FILTER `stage = WON` → UPDATE_RECORD `wonAt = agora` → (opcional) HTTP_REQUEST para o n8n |
| Exigir motivo de perda | Regra de validação (plano Organization) **ou** um workflow que cria uma Task "preencher motivo" para o dono, quando `stage = LOST` e `lostReason` está vazio |
| Negócio parado | CRON diário → FIND_RECORDS (`updatedAt` antes de 7 dias e stage aberto) → ITERATOR → criar Task. Guia: `how-tos/crm-automations/detect-stale-opportunities.mdx` |
| Lead de formulário | WEBHOOK → UPSERT_RECORD Person (por e-mail) → CREATE_RECORD Opportunity (`stage = NEW`) |
| Tempo em cada etapa | `views-pipelines/how-tos/track-time-in-stage.mdx` |
| Automações de ganho | `how-tos/crm-automations/closed-won-automations.mdx` |
| Classificar resposta | `CLASSIFY` sobre o texto do e-mail → IF_ELSE → atualizar `lifecycleStage` |

## 5. Workflow nativo × n8n
| Use workflow do Twenty quando… | Use n8n quando… |
|---|---|
| A lógica só mexe em dados do CRM | Envolve várias plataformas (SendFlow, GHL, Hotmart, Supabase) |
| Precisa reagir instantaneamente a uma mudança | Precisa de retentativa robusta, filas e logs centralizados |
| É regra de negócio do CRM (datas, tarefas, validação) | Já existe um fluxo n8n da DOSE que faz isso |

> **Regra DOSE:** publicar ou ativar um workflow é mudança em plataforma e precisa do "pode" do Raphael. O agente monta em rascunho e confere.
