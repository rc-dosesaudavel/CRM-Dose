# 03 — Pipelines comerciais, negócios ganhos e perdidos

> Siglas iguais às de [02-modelo-de-dados.md](02-modelo-de-dados.md).

## 1. O que é um pipeline no Twenty

Um pipeline é uma **view KANBAN agrupada por um campo SELECT**. Não existe uma entidade "Pipeline" separada.

- **View** (`MM/view/entities/view.entity.ts`):
  - `mainGroupByFieldMetadataId` define o campo SELECT cujas opções viram colunas. Ele substituiu o antigo `kanbanFieldMetadataId`.
  - `kanbanAggregateOperation` e `kanbanAggregateOperationFieldMetadataId` definem o total no topo de cada coluna (COUNT, SUM, AVG, MIN, MAX…).
  - Também guarda `shouldHideEmptyGroups`, `kanbanColumnWidth` e `groupLoadLimit`.
- **ViewGroup** (`MM/view-group/entities/`): uma linha por coluna (`fieldValue` = valor da opção, `isVisible`, `position`).
- **Card:** a ordem dos cards dentro da coluna é o campo `position` do registro. Arrastar um card entre colunas faz um update do SELECT, que dispara os eventos `opportunity.updated` (webhook e workflow).

### Pipeline padrão
Ver `TSA/view/compute-standard-opportunity-views.util.ts`: o objeto Opportunity já vem com a view **"By Stage"** (KANBAN por `stage`, somando `amount`). As opções padrão estão em `TSA/field-metadata/compute-opportunity-standard-flat-field-metadata.util.ts`:

| position | value | label |
|---|---|---|
| 0 | `NEW` | New |
| 1 | `SCREENING` | Screening |
| 2 | `MEETING` | Meeting |
| 3 | `PROPOSAL` | Proposal |
| 4 | `CUSTOMER` | Customer |

## 2. Vários pipelines

Há três formas, da mais simples para a mais isolada:

1. **Várias views KANBAN no mesmo objeto, com filtros diferentes.** Exemplo: "Pipeline High Ticket", filtrada por `produto = MENTORIA`. As colunas continuam iguais, porque o SELECT é o mesmo.
2. **Vários campos SELECT no mesmo objeto**, um por pipeline, cada um com sua view KANBAN. É o que faz o app de exemplo: `packages/twenty-apps/internal/real-estate/src/views/buyer-pipeline.view.ts` agrupa por `buyerStage` e filtra `property IS_NOT_EMPTY`.
3. **Um objeto personalizado por processo** (ex.: "Renovação", "Parceria"), cada um com seu SELECT de estágio. Isola tudo: campos, permissões e webhooks.

**Regra prática:** se as etapas são iguais e só muda o produto, use a opção 1. Se as etapas mudam, use a 2. Se o processo é outro, com outros campos e outros donos, use a 3.

Docs do usuário: `packages/twenty-docs/user-guide/views-pipelines/capabilities/kanban-views.mdx` e `how-tos/{set-up-a-sales-pipeline,show-expected-amount-in-pipeline,create-a-kanban-view-for-projects}.mdx`.

## 3. Ganho e perdido

**Nativamente não existe ganho/perdido.** O stage padrão termina em `CUSTOMER`, e não há `lostReason`, `isWon` nem `closedAt` ativos. O guia oficial (`user-guide/views-pipelines/how-tos/set-up-a-sales-pipeline.mdx`) manda **editar o Stage** para incluir **Closed Won** e **Closed Lost**.

### Modelo recomendado (padrão profissional)

| Campo (Opportunity) | Tipo | Valores / regra |
|---|---|---|
| `stage` | SELECT (editado) | `NEW`, `QUALIFIED`, `MEETING`, `PROPOSAL`, `NEGOTIATION`, **`WON`**, **`LOST`** |
| `lostReason` | SELECT | `PRICE`, `TIMING`, `NO_RESPONSE`, `COMPETITOR`, `NO_FIT`, `OTHER` |
| `lostReasonDetail` | TEXT | texto livre |
| `wonAt` | DATE_TIME | preenchido por workflow quando o stage vira WON |
| `lostAt` | DATE_TIME | preenchido por workflow quando o stage vira LOST |
| `source` | SELECT | origem do negócio (webinário, orgânico, indicação…) |
| `amount` | CURRENCY | já existe |

Automação e validação:
- **Regra de validação:** se `stage = LOST`, então `lostReason` não pode estar vazio. Regras de validação são recurso do plano Organization; ver `user-guide/data-model/capabilities/validation-rules.mdx`. Para usar `isIn` com o stage, ver `developers/extend/apps/data/validation-rules.mdx`.
- **Workflow** "Record updated (Opportunity)" + filtro `stage = WON` → Update record (`wonAt = now`) e, opcionalmente, um HTTP Request para avisar outro sistema. Veja [08-workflows.md](08-workflows.md).
- **Tempo em cada estágio:** a receita está em `user-guide/views-pipelines/how-tos/track-time-in-stage.mdx` (campos "Last Entered [Stage]" + workflow).
- **Negócio parado:** a receita está em `user-guide/workflows/how-tos/crm-automations/detect-stale-opportunities.mdx`.

### Views úteis
- **Pipeline aberto:** KANBAN com filtro `stage ≠ WON` e `stage ≠ LOST`, e a opção `shouldHideEmptyGroups`.
- **Ganhos do mês:** TABLE com filtro `stage = WON` e `wonAt` neste mês, somando `amount`.
- **Perdidos por motivo:** TABLE agrupada por `lostReason`.
- **Fechando este mês:** filtro `closeDate` neste mês, excluindo WON e LOST (receita do guia oficial).

### Métricas que saem desse modelo
- Taxa de conversão = WON ÷ (WON + LOST) no período.
- Ticket médio = soma de `amount` dos WON ÷ quantidade de WON.
- Ciclo de venda = `wonAt − createdAt`.
- Motivos de perda = contagem por `lostReason`.

Dashboards nativos: `packages/twenty-docs/user-guide/dashboards/`. Para análise mais pesada, leia os dados pela API ou por webhook e jogue num banco de BI (ex.: o Supabase de dados da DOSE).
