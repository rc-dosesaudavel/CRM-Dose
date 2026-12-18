# 10 — Blueprint: estrutura de CRM profissional (modelo DOSE)

> **Proposta**, não decisão. Antes de aplicar em qualquer instância, o Raphael precisa aprovar e registrar a decisão em `ds-revenue-dash/docs/decisoes.md`. Nada aqui foi criado em plataforma.
> Serve de ponto de partida reutilizável para qualquer operação de infoproduto com webinário, comercial e recorrência.

## 1. Princípios
1. **Contato é Person; negócio é Opportunity.** O lead **não** é um objeto separado, e sim um estágio do contato.
2. **Estágio ≠ tag ≠ origem.** Cada um tem o seu próprio campo:
   - estágio = SELECT;
   - origem = SELECT;
   - segmentação = MULTI_SELECT `tags`.
3. **O `value` das opções é contrato de integração.** Use UPPER_SNAKE_CASE e nunca renomeie o value (o label pode mudar).
4. **ID externo único** em cada objeto integrado, para permitir upsert idempotente.
5. **Modelo como código:** a forma final deve virar um app `twenty-sdk` versionado (veja [07 §6](07-integracoes-nativas-e-apps.md)), para recriar o CRM em qualquer instância.
6. **LGPD:** dados sensíveis (saúde, anamnese) ficam num objeto ou campo com **permissão de campo** restrita e nunca entram em payloads de webhook para terceiros.

## 2. Person (contato / lead) — campos personalizados
| Campo | Tipo | Valores |
|---|---|---|
| `lifecycleStage` | SELECT | `LEAD`, `ENGAJADO` (participou da live), `MQL`, `SQL` (abordado pelo comercial), `CLIENTE`, `EX_CLIENTE`, `DESCARTADO` |
| `source` | SELECT | `WEBINAR`, `ORGANICO_INSTAGRAM`, `TRAFEGO_PAGO`, `INDICACAO`, `WHATSAPP`, `IMPORTACAO`, `OUTRO` |
| `tags` | MULTI_SELECT | ex.: `WEBINAR_<EDICAO>`, `ASSISTIU_LIVE`, `CLICOU_OFERTA`, `CARRINHO_ABANDONADO`, `COMPRADOR`, `NAO_PERTURBE` |
| `whatsapp` | PHONES | |
| `externalIdGhl` | TEXT **Unique** | id do contato no GHL |
| `utmSource` / `utmCampaign` / `utmContent` | TEXT | atribuição |
| `firstWebinarAt` | DATE_TIME | |
| `leadScore` | NUMBER ou RATING | |
| `optOut` | BOOLEAN | sai de qualquer régua |

**Views:**
- Kanban "Funil de Leads", agrupado por `lifecycleStage`.
- Tabela "Leads da live X" (filtro em `tags` contém `WEBINAR_X`).
- Tabela "Para o comercial" (`lifecycleStage = SQL`, dono = eu).

## 3. Opportunity (negócio)
| Campo | Tipo | Valores |
|---|---|---|
| `stage` (editar o padrão) | SELECT | `NEW`, `CONTATO_FEITO`, `QUALIFICADO`, `PROPOSTA`, `NEGOCIACAO`, `WON`, `LOST` |
| `product` | SELECT | um valor por produto ou oferta |
| `source` | SELECT | os mesmos valores do Person |
| `lostReason` | SELECT | `PRECO`, `MOMENTO`, `SEM_RESPOSTA`, `CONCORRENTE`, `SEM_PERFIL`, `OUTRO` |
| `lostReasonDetail` | TEXT | |
| `wonAt` / `lostAt` | DATE_TIME | preenchidos por workflow |
| `paymentMethod` | SELECT | `PIX`, `CARTAO`, `BOLETO`, `RECORRENCIA` |
| `externalOrderId` | TEXT **Unique** | id do pedido na plataforma de pagamento |
| `webinarEdition` | TEXT ou SELECT | |

**Pipelines:**
- Kanban "Pipeline Comercial" (todos os produtos; somando `amount`; escondendo grupos vazios).
- Kanban "Pipeline <Produto High Ticket>" (filtro `product`).
- Se um processo tiver **outras etapas** (ex.: renovação), crie um SELECT `renewalStage` com sua própria view, ou um objeto separado (veja [03 §2](03-pipelines-ganho-perda.md)).

## 4. Automações sugeridas
| Evento | Onde | Ação |
|---|---|---|
| Compra aprovada (plataforma) | n8n → `POST /rest/batch/opportunities?upsert=true` | negócio `WON` + Person `lifecycleStage = CLIENTE` + tag `COMPRADOR`. **Regra DOSE: o comprador sai da régua na hora.** |
| `stage` virou WON ou LOST | Workflow nativo | preencher `wonAt`/`lostAt`; criar Task de onboarding ou de pós-perda |
| LOST sem `lostReason` | Validação ou workflow | bloquear, ou criar Task para o dono |
| Live terminou | n8n | liberar os leads da live para o comercial (`lifecycleStage = SQL`). **Regra DOSE: o comercial só aborda depois que a live termina.** |
| Negócio parado há 7 dias | Workflow CRON (UTC!) | Task para o dono |
| Mudança relevante | Webhook de saída → n8n → Supabase | BI e dashboard de receita, com reconciliação diária via API |

## 5. Roles
| Role | Acesso |
|---|---|
| `Admin` | tudo (Raphael) |
| `Comercial` | Person e Opportunity com leitura e edição; **por linha**: só os próprios negócios (plano Organization); sem destroy; sem campos sensíveis |
| `Gestor comercial` | leitura de tudo, edição de Opportunity, exportação |
| `integ-n8n` (API key) | só os objetos integrados; sem destroy; sem Settings |
| `agente-leitura` (API key do MCP) | somente leitura, com os campos sensíveis ocultos |

## 6. Ordem de implantação
1. Subir a instância (veja [09](09-self-host-e-operacao.md)) com `TAG` fixa e backup diário.
2. Criar roles e API keys por integração.
3. Criar os campos e as opções (tela ou API de metadados; depois consolidar num app SDK).
4. Criar views e pipelines.
5. Importar a base (CSV com upsert por e-mail, ou API em lote com `externalId`).
6. Ligar os webhooks para o n8n e a reconciliação.
7. Criar os workflows nativos em rascunho → aprovação do Raphael → ativar.
8. Conectar o MCP para os agentes (role de leitura).
