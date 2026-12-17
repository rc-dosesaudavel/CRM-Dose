# Mapa de fontes do CRM Comercial

17/12/2026 · Tarefa 1 do [roteiro](05-prompt-claude-dose.md) · levantamento só de leitura
Projeto Dose Saudável, sem vínculo com a ROI Ventures.

> Atualização de 17/12: a operação de 15/12 (zip do Comercial) foi conferida em [08-sincronizacao-17-12.md](08-sincronizacao-17-12.md). Produtos, cenários e etapas do funil real entraram no modelo 0.2.0 (PR 7); os fluxos estão especificados em [07-integracao-n8n.md](07-integracao-n8n.md).

Para cada campo do [dicionário](02-dicionario-crm.md) (modelo 0.1.0, 74 campos), de onde o dado vem **hoje**. Só contagens e nomes de tabela, fluxo e coluna; nenhum dado pessoal e nenhuma resposta de quiz ou anamnese.

## Como foi feito

| Fonte | Acesso | O que foi lido |
|---|---|---|
| Supabase da monetização (`yranygycivwfubjrrpve`) | Leitura (SQL de catálogo e contagens) | Esquemas `core`, `ops`, `public`, views, funções, cron, edge functions |
| n8n da Dose (Railway, `main-production-86e3`) | Leitura (MCP) | 118 fluxos listados; os de venda, Cademi, HotWebinar, anamnese, disparo 23h e Chatwoot abertos |
| `ds-revenue-dash` (docs/decisoes.md, dados.md, n8n.md, hotwebinar.md, docs 11, 12, 37, 38) | **Sem acesso** nesta sessão | Não lido. Conflitos abaixo não foram checados contra `decisoes.md` |
| Inlead, Cademi, ManyChat, Chatwoot, GHL, Hotmart, Braip (painéis) | Sem acesso direto | Só o que aparece no Supabase e nos fluxos do n8n |

## Resumo do que achei

1. **Existem dois bancos de vendas.** O Supabase da monetização (`core.orders`, `core.events`) parou de receber compra aprovada da Hotmart em **07/12** e da Braip em **29/11** (o painel `ops.saude_integracoes` mostra Hotmart, Braip, Cademi e SendFlow em vermelho). As vendas de hoje vão pelo fluxo n8n *Vendas (Braip + Assiny + Hotmart) → Dashboard + Planilha + GHL* para a tabela `vendas` de **outro projeto Supabase** ("Dose Saudável Vendas", `qspbidyppnqlzdiodgew`), para uma planilha Google, para o dashboard Lovable e para o GHL. Esse segundo projeto não aparece na conta desta sessão; um fluxo registra "banco de vendas bloqueado (402)" em 15/12.
2. **Quiz e anamnese chegam como um só evento.** O único formulário Inlead no banco (`formulario_id FmB6xr`) entra como `core.events.tipo = anamnese_respondida`, ~4,5 mil por dia, com `leadscore` e `classificacao` (`tier_v1`). O volume é de quiz (pré-compra), não de anamnese (pós-compra). Ele chega só com **telefone** (51,6 mil identidades Inlead, nenhuma de e-mail). As respostas cruas foram retiradas do banco em 18/10 (`ops.anamnese_planilha_gravar` devolve `anamnese_removida_18_10`). A ficha pós-compra é lida pelo n8n e guardada em Data Table do n8n e no Redis, fora do Supabase.
3. **O score existe, mas está congelado.** `core.person_state` tem 8.998 pessoas com `leadscore`, `score_quiz`, `score_funil`, `score_compra` e `tier_base`, calculados por último em **18/10/2026**. Ninguém tem Tier A (A exige `renda_validada`, que está sempre falso). Não existe a divisão Fit + Engajamento do modelo.
4. **HotWebinar não gera evento por pessoa no Supabase.** `core.webinar_attendance` e `ops.hotwebinar_sala_pessoa` estão vazias; há 61 edições em `core.webinar_sessions` (21/09 a 24/11). Os eventos da sala (viu oferta, clicou) vão para uma Data Table do n8n no fluxo *Hotwebinar - Recuperação*.
5. **Cademi já expõe dados.** Hoje há webhook de 1º acesso (`user.first_accessed`, 11 mil eventos até 27/11), eventos de acesso entregue (16,6 mil até 10/12) e API v1 com link de login automático (usada pelo n8n, guardada no Redis). Aulas assistidas e "viu conteúdo de produto" não aparecem em lugar nenhum.
6. **O Comercial roda hoje no Chatwoot + GHL.** Disparo 23h e conversas do Comercial passam pelo Chatwoot (conta 4; caixa 4 "Comercial BM04", caixa 3 "DV-02", caixas 1 e 2 de acesso e anamnese). O GHL ainda guarda contatos, tags e pipelines e move etapas, mas um fluxo registra "GHL sem saldo, nunca envia por lá" (15/12). O ManyChat alimenta a fila do 23h e o Direct do Instagram; há fluxo de contorno "ManyChat parou".
7. **Já existe um de/para pronto do GHL.** `public.ghl_field_map` tem 102 campos canônicos (doc 38) com origem no Supabase, tempo do dado e quem escreve. Ele é a base do de/para GHL → Twenty.

## Mapa campo a campo

Legenda da coluna "Existe hoje?": **sim** = o dado está numa tabela ou fluxo e dá para ler hoje; **parcial** = existe, mas incompleto, parado ou fora do Supabase da monetização; **não** = ninguém captura.

Abreviações: **SB** = Supabase da monetização; **SB-Vendas** = Supabase "Dose Saudável Vendas" (outro projeto); **DT** = Data Table do n8n.

### Pessoa · Identificação

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `idSupabase` | SB | `core.persons.id` | sim | 103,9 mil pessoas. `person_state.mesclado_em` indica pessoa fundida em outra |
| `idCademi` | SB | `core.identities` (`tipo = cademi_user_id`) | sim | 34 mil IDs. Também em `core.events.atributos.cademi_user_id` |
| `idManychat` | n8n | DT da fila 23h (`manychat_id`), fluxo *Disparo 23h - Front (ManyChat → GHL)* | parcial | Não vai ao SB. `ghl_field_map.id_manychat` aponta para `core.identities`, mas não há identidade `manychat` lá |
| `idChatwoot` | Chatwoot | Contato do Chatwoot (`cw:<id>`), conta 4 | parcial | Só aparece no payload dos fluxos. Nada grava no SB |

### Pessoa · Origem e atribuição

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `orgCanalPrimeiro` | SB | `core.orders.utm` | parcial | Pedidos Hotmart só trazem `sck`/`xcod`; `utm_source` só em 306 pedidos (Braip/Assiny). UTMify (`conversao_atribuida`) só tem 95 eventos de 11 a 13/09 |
| `orgCanalAtual` | SB | `core.orders.utm` | parcial | Mesmo problema. No GHL vira `contact.origem_de_trafego` |
| `orgCanalAcumulado` | SB | `core.orders.utm` | parcial | Idem |
| `orgCampanhaPrimeira` | SB / AtoZ | `core.orders.utm->>utm_campaign` | não | Quase vazio para Hotmart. `ops.atoz_kpi_aquisicao_dia` (AtoZ do Jonas) está vazia e é agregada, sem pessoa |
| `orgCampanhaAtual` | SB / AtoZ | idem | não | Idem |
| `orgFunilEntrada` | SB | `core.products.funil` do primeiro pedido; `core.events.fonte` | parcial | `funil` vem preenchido em parte dos produtos (`aquisicao-hotmart`, `webinario-braip`, `comercial-assiny`). No GHL: `contact.funil` |
| `orgIniciativaEntrada` | SB | `core.campaign_attribution` | não | Tabela vazia |
| `orgIniciativaAtual` | SB / GHL | `core.campaign_attribution`; GHL `contact.iniciativa` | não | Tabela vazia; no GHL o campo existe |

### Pessoa · Jornada

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `jorEtapaAtual` | SB | Derivável de `core.person_state` (`status_low_ticket`, `status_anamnese`, `status_upsell`) e `ops.jornada_pessoa` | parcial | Não existe como campo único; `person_state` parado em 18/10 |
| `jorMarcos` | SB | `ops.jornada_pessoa` (`area_de_membros`, `anamnese`, `webinario`, `viu_pitch`, `clicou_oferta`…) | parcial | View pronta; foto em `ops.jornada_pessoa_foto` (7,9 mil pessoas). Depende das fontes paradas |
| `jorEventosWebinario` | n8n / SB | DT do fluxo *Hotwebinar - Recuperação*; `core.webinar_audience.status_presenca` | parcial | Por pessoa só na DT do n8n. `webinar_audience` está vazia |
| `jorTempoPrimeiroAcesso` | SB | `core.events` `primeiro_acesso` (Cademi) menos `core.orders.aprovado_em` | parcial | Calculável até 27/11. `data_ausente_na_origem` marcado nos eventos: a hora do fato pode ser a hora da gravação |
| `jorConvitesWebinario` | SB | `ops.ghl_jornada_tag_historico` (21,4 mil tags), `ops.ghl_aula_envio` | parcial | Conta convites pelas tags do GHL, por edição `hw-AAAAMMDD` |

### Pessoa · Engajamento

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `engWebinariosAssistidos` | SB / n8n | `core.webinar_audience.edicoes_assistidas`; `ops.jornada_lead.presente` | parcial | Tabelas vazias hoje; webinários pausados desde 24/11 |
| `engUltimaLiveEm` | SB | `core.webinar_sessions.inicio_em` + presença | parcial | Sessões existem, presença por pessoa não |
| `engViuPitch` | SB / n8n | `ops.hotwebinar_sala_pessoa.viu_pitch`; DT do *Hotwebinar - Recuperação* | parcial | View vazia; na DT o tipo é `viu_oferta` |
| `engAulasAssistidas` | Cademi | — | não | Nenhum evento de aula na SB nem no n8n |
| `engResumoJornada` | SB | Não existe. Base: `ops.compras_por_pessoa.detalhe_texto` + `ops.jornada_pessoa` | não | No GHL há `opportunity.resumo_da_jornada` ("gerado no Supabase"), mas não achei a função que gera |

### Pessoa · Qualificação

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `quaTier` | SB | `core.person_state.tier_base` | parcial | B 294 · C 2.434 · D 3.745 · E 2.525; nenhum A. Último cálculo 18/10 |
| `quaScore` | SB | `core.person_state.leadscore`; `core.events.atributos.leadscore` (Inlead) | parcial | O do evento Inlead continua chegando; o consolidado parou |
| `quaFit` | SB | `core.person_state.score_quiz` (+ `score_compra`) | parcial | Não há "Fit" com esse nome; o mais próximo é o score do quiz |
| `quaEngajamento` | SB | `core.person_state.score_funil` | parcial | Idem; é um score de funil, não de engajamento como no modelo |
| `quaVersaoFormula` | SB | `core.events.atributos.classificacao->>versao` | sim | Hoje `tier_v1` |
| `quaCalculadoEm` | SB | `core.person_state.updated_at` | parcial | 18/10 |
| `quaObjetivoDeclarado` | Inlead | — | não | Respostas fora do SB desde 18/10; o inventário das perguntas depende do Inlead |
| `quaFaixaEtaria` | Inlead | — | não | Idem |
| `quaAjusteManual` | CRM | — | não | Nasce no CRM |
| `quaMotivoAjuste` | CRM | — | não | Nasce no CRM |

### Pessoa · Transacional

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `trxLtv` | SB / SB-Vendas | `ops.compras_por_pessoa.valor_total`; `core.orders` (`aprovado` − `reembolsado_em`) | parcial | No SB só até 07/12 (Hotmart). Dado atual em `SB-Vendas.vendas` |
| `trxQtdCompras` | SB / SB-Vendas | `core.orders` com `status_pagamento = aprovado` | parcial | Idem |
| `trxUltimaCompraEm` | SB / SB-Vendas | `core.orders.aprovado_em`; `person_state.ultima_compra_em` | parcial | Idem |

### Pessoa · Produto e entrega

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `prdComprado` | SB | `core.order_items` → `core.products.produto_comercial` | parcial | Catálogo tem ~100 ofertas; precisa de de/para para a lista `produtos` (ver Produtos e preços) |
| `prdAtivo` | SB | `core.order_items` + reembolso/chargeback em `core.orders` | parcial | Sem regra de expiração hoje |
| `prdEntrada` | SB | Primeiro `core.order_items` com `tipo_produto = principal` | parcial | No `ghl_field_map` está desativado (`ativo = false`) |
| `prdAceitouUpsell` | SB | `core.events` `tipo_venda = upsell`; `person_state.status_upsell` | parcial | Só 198 eventos marcados como upsell (Hotmart); `tipo_venda` vem vazio em 24,4 mil compras |
| `prdEntregaConfirmada` | SB | `core.events` `acesso_entregue` / `primeiro_acesso` (Cademi) | parcial | Até 10/12 e 27/11 |

### Pessoa · Plataforma e controle

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `pltGatewayEntrada` | SB | `core.orders.fonte` do primeiro pedido | sim | Valores reais: `hotmart`, `braip`, **`assiny`** (falta na lista `gateways`) |
| `ctlSuprimido` | SB | `ops.supressao_vigente` / `core.suppressions` (`bloqueia_comercial`) | sim | 2 supressões hoje. O GHL tem tags de blacklist à parte (`ops.webinar_blacklist_ghl`) |
| `ctlTeste` | SB | — | não | Não há marcação de contato de teste; os fluxos usam listas fixas de telefones de teste |
| `ctlUltimaExecucao` | n8n | Carimbo do fluxo | não | Nasce na integração |
| `ctlOrigemEscrita` | n8n | Carimbo do fluxo | não | Nasce na integração. Mesmo padrão já usado em `public.ghl_contacts.ctl_origem_escrita` |

### Oportunidade · Comercial

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `comEtapa` | GHL / Chatwoot | Pipeline GHL do 23h (5 etapas: novo, em conexão, conectado, proposta, ganho), movida pelo fluxo *23h Chatwoot - Eventos (Conectado / Proposta)* | parcial | Hoje a etapa vive no GHL. `core.commercial_outcomes` tem 69 linhas, todas `em_aberto` |
| `comCenarioEntrada` | n8n / GHL | Fila 23h (DT) + GHL `opportunity.motivo_de_entrada` | parcial | Só existe o cenário "comprou o front e não foi ao webinar" (fila 23h). Os cenários de webinário não são gerados por pessoa |
| `comTierEntrada` | SB | Foto de `person_state.tier_base`; GHL `opportunity.tier_na_entrada` | parcial | Score parado em 18/10 |
| `comRotaSdr` | Chatwoot | Caixa 3 (Thiago, manual) × caixa 4 (BM04, robô) no fluxo do 23h | parcial | A escolha da caixa é uma rota de fato, mas não é gravada como campo |
| `comProdutoOfertado` | SB / GHL | `public.webinar_edicao_produto`; GHL `opportunity.produtos_de_interesse` | parcial | De/para edição → produto existe, mas vazio |
| `comValorVespera` | SB | `ops.webinar_preco_oferta` (preço por produto, canal e data) | não | Tabela vazia; o valor aparece só na copy das mensagens |
| `comTemplateVersao` | SB / Meta | `ops.templates`, `ops.mensagem_envio` | não | Tabelas vazias; o nome do modelo está fixo no fluxo do 23h |
| `comDisparos` | n8n | DT da fila 23h (`status`: enviado, enviado_chatwoot, pulado_*) | parcial | Só o D+1 (23h). Sem follow-up 1 e 2 registrados |
| `comEngajamento` | Chatwoot | Webhook `message_created` no fluxo *23h Chatwoot - Eventos* (resposta da lead, áudio) | parcial | O evento existe; não é gravado em tabela |
| `comTentativasContato` | GHL / SB | GHL `opportunity.tentativas_de_contato`; `core.commercial_outcomes.tentativas_contato` | parcial | Preenchido à mão no GHL |
| `comEntrouEm` | n8n | DT da fila 23h (`entregue_em`, `disparar_em`) | parcial | Hoje a entrada é no dia seguinte às 7h, não à meia-noite (decisão de 16/12 no fluxo) |
| `comProximaAcao` | CRM | — | não | Nasce no CRM. Há fluxo *Lembrete da data prometida (D-1 e no dia)* que guarda a data combinada fora do SB |
| `comProximaAcaoEm` | CRM | — | não | Idem |
| `comMotivoPerda` | GHL | GHL `opportunity.motivo_de_perda`; `core.commercial_outcomes.motivo_perda` | parcial | Lista do GHL não confere com `motivosPerda` do modelo |
| `comObjecaoPrincipal` | CRM | — | não | Catálogo ainda não existe |
| `comFonteRegistro` | CRM | — | não | Nasce no CRM |

### Evento da jornada

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `tipo` | SB | `core.events.tipo` (vocabulário em `core.event_types`, 23 tipos) | sim | Precisa de de/para; ver tabela de eventos abaixo |
| `etapa` | SB | `core.event_types.etapa_funil` | parcial | 4 etapas no SB (aquisição, monetização, entrega, webinário) × 8 no modelo |
| `fonte` | SB | `core.events.fonte` | sim | Valores reais incluem **`assiny`** e **`utmify`**, que faltam em `fontesEvento` |
| `ocorridoEm` | SB | `core.events.ocorrido_em` | sim | Para Cademi, a flag `data_ausente_na_origem` avisa quando a hora é a da gravação |
| `idExterno` | SB | `core.events.id_externo_evento` (único por fonte) | sim | Mesma trava de idempotência do modelo |
| `detalhe` | SB | `core.events.atributos` (só campos não clínicos) | sim | Nunca levar `espelho_planilha_seguro` nem payload bruto |

### Compra

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? | Observação |
|---|---|---|---|---|
| `produto` | SB | `core.order_items.product_id` → `core.products.produto_comercial` | parcial | De/para para a lista `produtos` necessário |
| `etapaVenda` | SB | `core.events.tipo_venda`; `core.products.tipo_produto` e `funil` | parcial | `tipo_venda` vazio em 24,4 mil compras Hotmart; não há "comercial" nem "meteórico" |
| `valor` | SB | `core.orders.valor_total_centavos` / `valor_total_real` | sim | Até 07/12 (Hotmart) |
| `gateway` | SB | `core.orders.fonte` | sim | Inclui `assiny` |
| `status` | SB | `core.orders.status_pagamento` | sim | Valores reais: aprovado, pendente, pix_gerado, recusado, chargeback. Reembolso por `reembolsado_em` |
| `compradoEm` | SB | `core.orders.aprovado_em` | sim | |
| `idTransacao` | SB | `core.orders.pedido_id_externo` (+ `pedido_base`, `sufixo_transacao`) | sim | |

## Eventos da lista `tiposEvento`

| Tipo no CRM | Fonte de hoje | Tabela / tipo no SB | Existe hoje? |
|---|---|---|---|
| `QUIZ_RESPONDIDO` | Inlead (form `FmB6xr`) | `core.events` `anamnese_respondida` (fonte `inlead`) | sim, com o nome trocado |
| `COMPRA_APROVADA` | Hotmart, Braip, Assiny | `core.events` `compra_aprovada`; `core.orders` | parcial (SB parado: Hotmart 07/12, Braip 29/11) |
| `CARRINHO_ABANDONADO` | Braip | `core.events` `checkout_iniciado` | parcial (só Braip, 38 eventos) |
| `PIX_GERADO_NAO_PAGO` | Braip, Assiny | `core.events` `pix_gerado`; `ops.pix_nao_pago` | parcial (Hotmart não manda) |
| `REEMBOLSO` | Braip; Hotmart | `core.events` `compra_reembolsada`; `core.orders.reembolsado_em`; fluxo *Planilha de vendas - Reembolso* | parcial |
| `ANAMNESE_CONVITE_ENVIADO` | Chatwoot (caixas 1 e 2) | — | não |
| `ANAMNESE_PREENCHIDA` | Formulário da ficha → n8n | Sub-fluxo *Ficha anamnese → filtro 23h* (DT) | parcial (fora do SB) |
| `ACESSO_MAGIC_LINK_ENVIADO` | Cademi API v1 → n8n → Redis | Fluxos *Cademi - Link de Login Central* e *Cademi - Guardar Login Automatico* | parcial (fica no Redis, sem evento) |
| `ACESSO_ENTREGA_ADICIONADA` | Cademi | `core.events` `acesso_entregue` | sim (até 10/12) |
| `ACESSO_ENTREGA_ERRO` | Cademi | — | não |
| `UPSELL_VIU_VIDEO` | — | `core.event_types` tem `upsell_ofertado`, sem eventos | não |
| `UPSELL_CLICOU` | — | — | não |
| `UPSELL_COMPROU` | Hotmart | `core.events` `tipo_venda = upsell` | parcial |
| `CADEMI_PRIMEIRO_ACESSO` | Cademi (webhook `user.first_accessed`) | `core.events` `primeiro_acesso` | sim (até 27/11) |
| `CADEMI_AULA_ASSISTIDA` | — | — | não |
| `CADEMI_VIU_CONTEUDO_PRODUTO` | — | — | não (há fluxo inativo *Entrada automática - frase da área de membros*) |
| `WEB_CONVIDADA` | GHL (tags) | `ops.ghl_jornada_tag_historico`, `ops.ghl_aula_envio` | parcial |
| `WEB_COMPARECEU` | HotWebinar | `core.event_types` `presente_live`, sem eventos; DT do n8n | parcial |
| `WEB_SAIU_ANTES_PITCH` | HotWebinar | `ops.hotwebinar_sala_pessoa.abandonou_antes_pitch` (vazia) | não |
| `WEB_VIU_PITCH` | HotWebinar | DT do *Hotwebinar - Recuperação* (`viu_oferta`) | parcial |
| `WEB_CLICOU_CHECKOUT` | HotWebinar | DT do *Hotwebinar - Recuperação* (`clicou_oferta`) | parcial |
| `COM_DISPARO_ENVIADO` | n8n + Chatwoot | DT da fila 23h | parcial |
| `COM_RESPOSTA_RECEBIDA` | Chatwoot | Webhook do fluxo *23h Chatwoot - Eventos* | parcial (não gravado) |
| `COM_GANHO` | n8n + GHL | Fluxos *23h Chatwoot - Ganho* e *Vendas …* movem a oportunidade no GHL | parcial |
| `COM_PERDA` | GHL | Motivo de perda manual no GHL | parcial |

Eventos que o SB tem e o modelo não: `order_bump_aceito` (1.061), `downsell_aceito`, `rastreio_atualizado` (entrega física Braip), `entrou_grupo` / `saiu_grupo` (SendFlow, ~7 mil até 03/10), `mensagem_entregue`, `mensagem_respondida`, `inscreveu_webinar`, `conversao_atribuida`.

## Respostas aos 8 pontos do roteiro

### 1. Supabase

- **Pessoa:** `core.persons` (103,9 mil) + `core.identities` (229 mil: e-mail, telefone, `hotmart_buyer_id`, `cademi_user_id`). Chave e-mail com telefone para casar, como no modelo.
- **Eventos:** `core.events` (133 mil), com vocabulário fechado em `core.event_types`. Entrada por `ingest-event` (edge function → `core.raw_events`, idempotente por fonte + ID externo) e por `public.ingest_inbox`. Os eventos Inlead entram direto em `core.events`, sem `raw_event`; o escritor não está nesta instância do n8n.
- **Compras:** `core.orders` (40,5 mil) e `core.order_items`, catálogo em `core.products`.
- **Quiz e anamnese:** só o resultado (`leadscore`, `classificacao`) no evento Inlead. Respostas removidas em 18/10; não existe `restricted.anamnese_responses`, citada na descrição do tipo.
- **Score:** `core.person_state` (ver item 6).
- **Blacklist:** `core.suppressions` e a view `ops.supressao_vigente` (bloqueia convite, grupo, privado, comercial).
- **Já pronto para o Comercial:** `ops.fila_comercial` (fila com SLA, tier, score e status), `ops.jornada_pessoa`, `ops.compras_por_pessoa`, `ops.saude_integracoes`.

### 2. n8n (Railway)

| Origem | Fluxo | Grava em |
|---|---|---|
| Hotmart, Braip, Assiny (vendas) | *Vendas (Braip + Assiny + Hotmart) → Dashboard + Planilha + GHL* | `SB-Vendas.vendas`, planilha Google, dashboard Lovable, GHL (tags `pago-*`, oportunidade → Ganho), Chatwoot (contato), DT de recusas |
| Hotmart (acompanhamento 90D) | *Hotmart - Compra Aprovada -> Entrega do Acompanhamento 90D*, *Hotmart COMERCIAL … Acompanhamento 90D*, *Hotmart - Pendentes e Reembolsos* | Entrega e planilha do 90D |
| Braip (abandono, Pix, rastreio) | *Braip - aviso de compra não concluída*, *Braip - Rastreio pelo Chatwoot* | Chatwoot |
| Inlead | — | Nenhum fluxo nesta instância. Os eventos chegam ao SB por outro caminho |
| Anamnese (ficha pós-compra) | *Ficha anamnese → filtro 23h* (sub-fluxo) | DT de fichas (marca "desempregada", "dona de casa", "interesse") |
| Fichas do 90D | *Fichas do Acompanhamento - Receber Preenchimento* | Redis (`fichas90:*`) |
| Cademi | *Cademi - Guardar Login Automatico (webhook)*, *Cademi - Link de Login Central (API v1)*, *Cademi - Reenviar Acesso* | Redis (link de login); nada no SB |
| HotWebinar | *Hotwebinar - Recuperação* | DT de eventos da sala e de compras; GHL pipeline de recuperação (Lead A = clicou, Lead B = viu oferta) |
| ManyChat | *Disparo 23h - Front (ManyChat → GHL)*, *Direct Instagram (ManyChat) + Claude* | DT da fila 23h; GHL; Chatwoot |
| Chatwoot | *23h Chatwoot - Eventos*, *23h Chatwoot - Ganho*, *Vigia do comercial*, *Suporte Geral*, *Acompanhamento 90D* | GHL (etapa), etiquetas no Chatwoot, robô |

O sync Supabase → GHL (`public.ghl_contacts`, 6,1 mil escritos por `n8n:sincroniza-contatos` até hoje) roda, mas não achei o fluxo pelo nome nesta instância.

### 3. Quiz (Inlead)

- Não coleta e-mail, pelo menos não o envia ao SB: só telefone (51,6 mil identidades Inlead, zero e-mail).
- Lista de perguntas e categorias de dinheiro, necessidade e urgência: **não deu para levantar**. As respostas saíram do SB em 18/10 e não tenho acesso ao Inlead. O que se sabe pelo resultado: existe `score_quiz_parcial` e a pendência `renda_faixa` (a faixa de renda não está sendo capturada ou validada em nenhum caso).

### 4. Cademi

| Dado | Existe? | Como |
|---|---|---|
| Magic link | sim | API v1 (`/api/v1/usuario/<email>` devolve `login_auto`) e webhook de login automático; guardado no Redis |
| Entrega adicionada | sim | Evento `acesso_entregue` no SB (até 10/12) |
| Entrega com erro | não | |
| 1º acesso | sim | Webhook `user.first_accessed` → `primeiro_acesso` (até 27/11) |
| Aulas assistidas | não | |

### 5. WhatsApp

- **Chatwoot** (Railway, conta 4): caixa 4 "Comercial BM04" (disparo 23h e robô Claude), caixa 3 "DV-02" (Thiago, manual desde 17/12), caixas 1 e 2 (acesso e anamnese). Há ainda uma caixa de suporte citada nos fluxos como `a21c`. Dá para guardar o ID do contato (`cw:<id>`), da conversa e da caixa.
- **ManyChat:** entrada da fila do 23h (webhook com `manychat_id`) e Direct do Instagram. Há fluxo "ManyChat parou" repondo a fila pelas vendas.
- **GHL:** ainda tem contatos, tags, pipelines e o número antigo; disparo por lá parou por falta de saldo (registro de 15/12).
- Na prática o Comercial já está centralizado no Chatwoot. A decisão de "onde centralizar" parece tomada, mas não está registrada nos docs deste repo.

### 6. Score

`core.person_state` com `score_quiz`, `score_compra`, `score_funil`, `leadscore`, `tier_base`, `renda_validada`, `prioridade_acionavel` e `rota_disparo`. Versão `tier_v1` (doc 16). Último cálculo em 18/10, 8.998 pessoas. Não é Fit + Engajamento e não tem Tier A. O evento Inlead traz um `leadscore` por resposta que continua chegando.

### 7. Produtos e preços (referência de `core.products`, sem os preços do Pedro)

| Lista `produtos` | Nome real nas plataformas | Preço de referência |
|---|---|---|
| `FRONT_37` | "Combo da Dieta Hormonal Natural" (Hotmart), também "Combo Menopausa Magra", "Semana da Desinflamação 40+" | R$ 34,90 a R$ 99 por oferta; nenhuma de R$ 37 no catálogo |
| `UPSELL_DIETA_PERSONALIZADA` | "Fórmula de Manipulados Obrigatórios" (upsell Hotmart); "Protocolo de Blindagem Cardiovascular" | R$ 73,50 a R$ 197 |
| Order bump (falta na lista) | "Acompanhamento Individual no WhatsApp 90d", "Guia de Suplementos para Menopausa", "Exames Obrigatórios 40+", "Sua Libido de Volta" | R$ 19,90 a R$ 139,90 |
| `COMBO_RECUPERACAO` | "Super Combo da Menopausa" / "Farmácia Natural da Menopausa" | R$ 197 e R$ 297 (as duas existem) |
| `THERMO_DOSE` | "Thermo Dose" (Braip): 1, 3 ou 6 potes | R$ 197 · R$ 397 · R$ 957 |
| `DOSE_VIDA` | "Dose Vida" (Braip): 1, 3 ou 6 potes | R$ 197,90 · R$ 397 · R$ 697 / R$ 957 |
| Falta na lista | "Acompanhamento Nutri com Você" / "Acompanhamento Individual" (Hotmart e Assiny, vendido pelo Comercial) | R$ 497 a R$ 2.997 |
| Falta na lista | "Combo Webinar Thermo Dose + Acomp. 90D" (Braip) | sem preço no catálogo |

### 8. GHL

- De/para pronto: `public.ghl_field_map` (102 campos; 53 já criados no GHL). Campos de contato e oportunidade com chave `contact.*` e `opportunity.*`, origem no SB, tempo e quem escreve.
- Pipelines em uso: Comercial do 23h (novo → em conexão → conectado → proposta → ganho), "Front 23h / Novo Lead" e Recuperação do webinário (Lead A / Lead B). As tabelas `public.ghl_pipeline_stages` e `public.ghl_stage_depara` existem, vazias.
- Tags fazem papel de campo (`pago-*`, `disparo-23h-front`, `fluxo-novo-td/dv`, `atendimento-manual`, `webinar-blacklist`…). Na troca para o Twenty viram campos `com*`, `ctl*` e eventos.

## Lacunas

**Campos sem fonte hoje** (preencher no CRM ou no futuro): `engAulasAssistidas`, `quaObjetivoDeclarado`, `quaFaixaEtaria`, `orgCampanhaPrimeira`, `orgCampanhaAtual`, `orgIniciativaEntrada`, `orgIniciativaAtual`, `engResumoJornada`, `comValorVespera`, `comTemplateVersao`, `ctlTeste`, e os que nascem no CRM (`quaAjusteManual`, `quaMotivoAjuste`, `comProximaAcao`, `comProximaAcaoEm`, `comObjecaoPrincipal`, `comFonteRegistro`).

**Eventos que ninguém captura:** convite da anamnese enviado, entrega com erro na Cademi, upsell visto e clicado, aula assistida, viu conteúdo de produto, saiu antes do pitch. Resposta da lead no Comercial chega por webhook, mas não é gravada.

**Problemas de fonte:**
- Supabase da monetização parado para vendas (Hotmart 07/12, Braip 29/11) e Cademi (10/12). O dado atual está em `SB-Vendas`, fora do acesso desta sessão.
- Quiz gravado como `anamnese_respondida`; ficha pós-compra fora do SB.
- `person_state` parado desde 18/10.
- Listas do modelo sem valores reais: `gateways` e `fontesEvento` sem Assiny (e UTMify); `produtos` sem order bump e sem o Acompanhamento.
- Alguns fluxos do n8n têm tokens e chaves fixos no código dos nós. Não copiei nenhum aqui; vale mover para credenciais.
- 27 tabelas dos esquemas `spy` e `email` estão sem RLS no Supabase, ou seja, abertas à chave anônima. Não mexi; é do Vitor.

**Decisões que dependem de alguém:**

| Quem | Decisão |
|---|---|
| Raphael | Qual banco o CRM lê: Supabase da monetização (religar Hotmart/Braip/Cademi) ou o "Dose Saudável Vendas" |
| Raphael | Confirmar que o Chatwoot é o centro do WhatsApp do Comercial e o GHL sai |
| Raphael | Hora de entrada no Comercial: meia-noite (documento-mestre) ou dia seguinte às 7h (fluxo atual) |
| Raphael | Lista `produtos` final, incluindo order bump e Acompanhamento |
| Vitor | Acesso de leitura ao "Dose Saudável Vendas" e ao `ds-revenue-dash`; quem grava os eventos Inlead; recalcular `person_state` |
| Vitor | Voltar a gravar Hotmart, Braip e Cademi no Supabase da monetização |
| Vitor / Marina | Inventário das perguntas do quiz e da anamnese (categorias, sem respostas) para faixa etária, objetivo e renda |
| Jonas | UTM das compras Hotmart (hoje só `sck`/`xcod`) e acesso ao AtoZ para campanha e iniciativa |
| Pedro | Preço final de Thermo Dose e Dose Vida (1, 3, 6 potes) e do combo da recuperação (R$ 197 e R$ 297 convivem) |
