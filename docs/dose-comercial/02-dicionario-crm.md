# Dicionário do CRM Comercial

> Gerado de `dose-apps/comercial/modelo/modelo-crm.json` (versão 0.2.0, 2026-12-17). Não edite este arquivo: edite o modelo e rode `node scripts/gerar-modelo.mjs`.

Tempo do dado: **primeiro** grava só se vazio · **atual** sempre sobrescreve · **acumulado** soma sem remover.
Quem escreve: **sb** integração a partir do Supabase · **crm** pessoa no CRM · **sb→crm** criado pela integração e ajustável no CRM · **n8n** integração direta de outra plataforma (Chatwoot, GHL).

## Pessoa (lead)

### Identificação

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `idSupabase` | ID no Supabase | TEXT | primeiro | sb | UUID da pessoa no Supabase da monetização; elo com o registro completo |
| `idCademi` | ID na Cademi | TEXT | primeiro | sb | Suporte à entrega |
| `idManychat` | ID no ManyChat | TEXT | primeiro | sb | Permite pedir disparo pontual |
| `idChatwoot` | ID no Chatwoot | TEXT | primeiro | sb | Conversa do agente de Suporte ou do SDR |
| `idGhl` | ID no GHL | TEXT | primeiro | n8n | Id do contato no GHL; usado na migração e na convivência |

### Origem e atribuição

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `orgCanalPrimeiro` | Canal de entrada | SELECT (`canais`) | primeiro | sb | Grava só se vazio |
| `orgCanalAtual` | Canal atual | SELECT (`canais`) | atual | sb | Sempre sobrescreve |
| `orgCanalAcumulado` | Canais por onde passou | MULTI_SELECT (`canais`) | acumulado | sb | União sem duplicar; nunca remove |
| `orgCampanhaPrimeira` | Campanha de entrada | TEXT | primeiro | sb | utm_campaign cru; convenção de nomes do Jonas |
| `orgCampanhaAtual` | Campanha atual | TEXT | atual | sb | utm_campaign da última entrada |
| `orgFunilEntrada` | Funil de entrada | SELECT (`funisEntrada`) | primeiro | sb | Grava só se vazio |
| `orgIniciativaEntrada` | Iniciativa de entrada | TEXT | primeiro | sb | Padrão tipo-produto-mmaa (ex.: webinar-thermo-1226) |
| `orgIniciativaAtual` | Iniciativa atual | TEXT | atual | sb→crm | Iniciativa que trabalha a lead agora |

### Jornada

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `jorEtapaAtual` | Etapa da jornada | SELECT (`etapasJornada`) | atual | sb | Última etapa alcançada; só avança |
| `jorMarcos` | Marcos da jornada | MULTI_SELECT (`marcosJornada`) | acumulado | sb | Tudo o que a lead já fez; nunca remove |
| `jorEventosWebinario` | Eventos do webinário | MULTI_SELECT (`eventosWebinario`) | atual | sb | Reflete o último webinário da lead; zera a cada novo convite |
| `jorTempoPrimeiroAcesso` | Tempo até o 1º acesso | SELECT (`tempoPrimeiroAcesso`) | primeiro | sb | Faixa entre a compra e o 1º acesso na Cademi |
| `jorConvitesWebinario` | Convites de webinário | NUMBER | acumulado | sb | Quantos dias de convite recebeu |

### Engajamento

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `engWebinariosAssistidos` | Webinários assistidos | NUMBER | acumulado | sb | Soma de presenças |
| `engUltimaLiveEm` | Última live em | DATE | atual | sb | Data do evento, nunca a data da gravação |
| `engViuPitch` | Viu o pitch | BOOLEAN | atual | sb | Em qualquer webinário |
| `engAulasAssistidas` | Aulas assistidas na Cademi | NUMBER | atual | sb | Depende da Cademi expor esse dado |
| `engResumoJornada` | Resumo da jornada | TEXT | atual | sb | Leitura em 5 segundos, ex.: "front 03/09 · anamnese ok · 2 lives · pitch 09/09" |

### Qualificação

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `quaTier` | Faixa do score | SELECT (`tiers`) | atual | sb | Calculada no Supabase; A 80–100, B 65–79, C 45–64, D 25–44, E 0–24 |
| `quaScore` | Leadscore | NUMBER | atual | sb | 0–100 = Fit + Engajamento |
| `quaFit` | Fit | NUMBER | atual | sb | 0–100; dinheiro pesa mais, depois necessidade e urgência |
| `quaEngajamento` | Engajamento (score) | NUMBER | atual | sb | 0–100; comportamento na jornada |
| `quaVersaoFormula` | Versão da fórmula | TEXT | atual | sb | Ex.: v1.0; obrigatório para comparar coortes |
| `quaCalculadoEm` | Score calculado em | DATE_TIME | atual | sb | Data do último cálculo |
| `quaObjetivoDeclarado` | Objetivo declarado | TEXT | atual | sb | Categoria do quiz, nunca a resposta crua; vira lista quando o quiz for inventariado |
| `quaFaixaEtaria` | Faixa etária | SELECT (`faixasEtarias`) | atual | sb | Faixas a validar com a Marina |
| `quaAjusteManual` | Ajuste manual do score | NUMBER | atual | crm | −20 a +20; exige motivo |
| `quaMotivoAjuste` | Motivo do ajuste | TEXT | atual | crm | Obrigatório se houver ajuste |

### Transacional

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `trxLtv` | LTV | CURRENCY | atual | sb | Compras aprovadas menos reembolsos, em BRL |
| `trxQtdCompras` | Qtd. de compras | NUMBER | atual | sb | Só aprovadas |
| `trxUltimaCompraEm` | Última compra em | DATE | atual | sb | Data da compra, nunca a data da gravação |

### Produto e entrega

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `prdComprado` | Produtos comprados | MULTI_SELECT (`produtos`) | acumulado | sb | Nunca perde item; base do LTV |
| `prdAtivo` | Produtos ativos | MULTI_SELECT (`produtos`) | atual | sb | Perde item em reembolso ou expiração; decide a comunicação |
| `prdEntrada` | Produto de entrada | SELECT (`produtos`) | primeiro | sb | Produto do primeiro pagamento |
| `prdAceitouUpsell` | Aceitou o upsell | BOOLEAN | atual | sb |  |
| `prdEntregaConfirmada` | Entrega confirmada | BOOLEAN | atual | sb | Acesso na Cademi confirmado |

### Plataforma e controle

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `pltGatewayEntrada` | Gateway de entrada | SELECT (`gateways`) | primeiro | sb |  |
| `ctlSuprimido` | Suprimido (não contatar) | BOOLEAN | atual | sb | Espelho da blacklist; o Comercial não edita |
| `ctlTeste` | Contato de teste | BOOLEAN | atual | sb/crm | Sai de todo relatório |
| `ctlUltimaExecucao` | Última execução | TEXT | atual | sb | workflow:execução:timestamp |
| `ctlOrigemEscrita` | Origem da escrita | SELECT (`origensEscrita`) | atual | sb/crm | Toda escrita automatizada carimba |

## Oportunidade

### Comercial

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `comEtapa` | Etapa comercial | SELECT (`etapasComercial`) | atual | sb/crm | Muda quando a lead faz algo observável, não o vendedor |
| `comCenarioEntrada` | Cenário de entrada | SELECT (`cenariosEntrada`) | primeiro | sb | Define o template do D+1 |
| `comTierEntrada` | Faixa na entrada | SELECT (`tiers`) | primeiro | sb | Foto do Tier quando entrou no Comercial |
| `comRotaSdr` | Rota do SDR | SELECT (`rotasSdr`) | atual | sb/crm | Muito áudio/interação → Thiago; objetiva → Giovanni; caso de pagamento → checkout |
| `comProdutoOfertado` | Produto ofertado | SELECT (`produtos`) | atual | sb/crm | O produto do webinário que ela viu |
| `comValorVespera` | Valor ofertado na véspera | CURRENCY | primeiro | sb | A primeira oferta do Comercial nunca contradiz este valor |
| `comValoresEnviadosEm` | Valores enviados em | DATE_TIME | primeiro | n8n | Primeira vez que a lead recebeu o preço (etiqueta valores-enviados no Chatwoot) |
| `comLinkEnviadoEm` | Link enviado em | DATE_TIME | primeiro | n8n | Primeiro link de pagamento enviado (etiqueta link-pagamento no Chatwoot) |
| `comDataPrometida` | Data prometida de pagamento | DATE | atual | crm | Data que a lead combinou para pagar; substitui o lembrete de data |
| `comTemplateVersao` | Versão do template | TEXT | atual | sb | Para os testes A/B |
| `comDisparos` | Disparos | MULTI_SELECT (`disparos`) | acumulado | sb |  |
| `comEngajamento` | Engajamento na conversa | MULTI_SELECT (`engajamentoComercial`) | atual | sb/crm | 48h sem resposta leva à próxima etapa, salvo combinado |
| `comTentativasContato` | Tentativas de contato | NUMBER | acumulado | sb/crm | Incrementa a cada tentativa |
| `comEntrouEm` | Entrou no Comercial em | DATE_TIME | primeiro | sb | Meia-noite do dia do webinário, ou logo após o upsell sem webinário |
| `comProximaAcao` | Próxima ação | TEXT | atual | crm |  |
| `comProximaAcaoEm` | Próxima ação em | DATE_TIME | atual | crm |  |
| `comMotivoPerda` | Motivo de perda | SELECT (`motivosPerda`) | atual | crm | Obrigatório na perda; cada motivo tem um dono |
| `comObjecaoPrincipal` | Objeção principal | TEXT | atual | crm | Vira lista quando o catálogo de objeções fechar |
| `comMotivoGanho` | Motivo do ganho | TEXT | atual | crm | O que fez a lead comprar; alimenta o leadscore junto com o motivo de perda |
| `comFonteRegistro` | Fonte do registro | SELECT (`fontesRegistro`) | atual | crm | De onde veio o ganho ou a perda |
| `idGhlOportunidade` | ID da oportunidade no GHL | TEXT | primeiro | n8n | Id da oportunidade no GHL; usado na migração e na convivência |

## Evento da jornada

### Evento

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `tipo` | Tipo | SELECT (`tiposEvento`) | primeiro | sb |  |
| `etapa` | Etapa | SELECT (`etapasEvento`) | primeiro | sb |  |
| `fonte` | Fonte | SELECT (`fontesEvento`) | primeiro | sb |  |
| `ocorridoEm` | Ocorrido em | DATE_TIME | primeiro | sb | Hora do fato na origem, nunca a hora da gravação |
| `idExterno` | ID externo | TEXT | primeiro | sb | Trava de idempotência no formato FONTE:id (ex.: HOTMART:HP123); nunca repete |
| `detalhe` | Detalhe | TEXT | primeiro | sb | Só informação não clínica |

## Compra

### Compra

| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |
|---|---|---|---|---|---|
| `produto` | Produto | SELECT (`produtos`) | primeiro | sb |  |
| `etapaVenda` | Etapa da venda | SELECT (`etapasVenda`) | primeiro | sb | Qual time vendeu |
| `valor` | Valor | CURRENCY | primeiro | sb | BRL, convertido uma vez |
| `gateway` | Gateway | SELECT (`gateways`) | primeiro | sb |  |
| `status` | Status | SELECT (`statusCompra`) | atual | sb |  |
| `compradoEm` | Comprado em | DATE_TIME | primeiro | sb | Hora do pagamento na origem |
| `idTransacao` | ID da transação | TEXT | primeiro | sb | Trava de idempotência |

## Relações

| De | Campo | Para | Campo inverso |
|---|---|---|---|
| Evento da jornada | `pessoa` | Pessoa (lead) | `eventosJornada` |
| Compra | `pessoa` | Pessoa (lead) | `compras` |
| Compra | `oportunidade` | Oportunidade | `compras` |

## Regras de validação

| Objeto | Regra | Expressão |
|---|---|---|
| Oportunidade | Perda exige motivo | `comEtapa != 'PERDIDA' or isDefined(comMotivoPerda)` |
| Pessoa (lead) | Ajuste de score exige motivo | `not isDefined(quaAjusteManual) or quaAjusteManual == 0 or isNonEmptyString(quaMotivoAjuste)` |
| Pessoa (lead) | Ajuste entre -20 e +20 | `not isDefined(quaAjusteManual) or (quaAjusteManual >= -20 and quaAjusteManual <= 20)` |

## Listas

- **canais:** `META_ADS` (Meta Ads) · `INSTAGRAM_ORGANICO` (Instagram orgânico) · `BASE` (Base) · `GRUPO_WHATSAPP` (Grupo de WhatsApp) · `INDICACAO` (Indicação) · `DIRETO` (Direto)
- **funisEntrada:** `QUIZ_INLEAD` (Quiz (Inlead)) · `CHECKOUT_DIRETO` (Checkout direto) · `CAPTURA_WEBINAR` (Captura de webinário) · `GRUPO` (Grupo)
- **etapasJornada:** `QUIZ_RESPONDIDO` (Quiz respondido) · `COMPROU_FRONT` (Comprou o front (R$ 37)) · `ANAMNESE_PENDENTE` (Anamnese pendente) · `ANAMNESE_PREENCHIDA` (Anamnese preenchida) · `ACESSO_ENVIADO` (Acesso enviado) · `ACESSOU_CADEMI` (Acessou a Cademi) · `VIU_UPSELL` (Viu o upsell) · `COMPROU_UPSELL` (Comprou o upsell) · `EM_WEBINARIO` (Em webinário) · `NO_COMERCIAL` (No Comercial) · `CLIENTE_FISICO` (Cliente de produto físico)
- **marcosJornada:** `QUIZ_RESPONDIDO` (Quiz respondido) · `COMPROU_FRONT` (Comprou o front) · `ANAMNESE_PREENCHIDA` (Anamnese preenchida) · `ACESSOU_CADEMI` (Acessou a Cademi) · `VIU_UPSELL` (Viu o upsell) · `COMPROU_UPSELL` (Comprou o upsell) · `VIU_CONTEUDO_PRODUTO` (Viu aula ou ebook de produto)
- **eventosWebinario:** `CONVIDADA` (Convidada) · `COMPARECEU` (Compareceu) · `SAIU_ANTES_PITCH` (Saiu antes do pitch) · `VIU_PITCH` (Viu o pitch) · `CLICOU_CHECKOUT` (Clicou no checkout) · `COMPROU` (Comprou)
- **tempoPrimeiroAcesso:** `ATE_1H` (Até 1h) · `ATE_3H` (Até 3h) · `ATE_5H` (Até 5h) · `ATE_12H` (Até 12h) · `MAIS_DE_12H` (Mais de 12h) · `NUNCA_ACESSOU` (Nunca acessou)
- **tiers:** `A` (A) · `B` (B) · `C` (C) · `D` (D) · `E` (E)
- **faixasEtarias:** `ATE_39` (Até 39) · `DE_40_A_44` (40 a 44) · `DE_45_A_49` (45 a 49) · `DE_50_A_54` (50 a 54) · `DE_55_A_59` (55 a 59) · `MAIS_DE_60` (60 ou mais)
- **produtos:** `FRONT_37` (Front R$ 37 (curso, ebook, app)) · `UPSELL_DIETA_PERSONALIZADA` (Upsell Dieta Personalizada) · `COMBO_RECUPERACAO` (Combo da recuperação) · `THERMO_DOSE` (Thermo Dose) · `DOSE_VIDA` (Dose Vida) · `ACOMP_90D` (Acompanhamento 90 dias (R$ 397)) · `ACOMP_90D_BASICO` (Acompanhamento 90 dias, degrau (R$ 127, sem dieta personalizada)) · `ACOMP_30D` (Acompanhamento 30 dias (downsell R$ 147)) · `CONSULTA_INDIVIDUAL` (Consulta individual (R$ 1.497 / 1.297 / 997)) · `SUPER_COMBO` (Super Combo (R$ 197)) · `RITUAL_CHAS` (Ritual dos Chás (R$ 37, Instagram)) · `FORMULA_MANIPULADOS` (Fórmula de Manipulados (R$ 97)) · `OUTRO` (Outro)
- **gateways:** `HOTMART` (Hotmart) · `BRAIP` (Braip) · `ASSINY` (Assiny) · `OUTRO` (Outro)
- **origensEscrita:** `N8N_SYNC` (n8n (tempo real)) · `N8N_LOTE` (n8n (lote)) · `AGENTE_IA` (Agente de IA) · `MANUAL` (Manual) · `MIGRACAO_GHL` (Migração do GHL)
- **etapasComercial:** `NOVA` (Nova) · `CONTATADA` (Contatada) · `CONECTADA` (Conectada) · `PROPOSTA_RECEBIDA` (Proposta recebida) · `LINK_ENVIADO` (Link de pagamento enviado) · `GANHA` (Ganha) · `PERDIDA` (Perdida)
- **cenariosEntrada:** `WEB_SAIU_ANTES_PITCH` (Saiu antes do pitch) · `WEB_VIU_PITCH_SEM_CLIQUE` (Viu o pitch e não clicou) · `WEB_CHECKOUT_ABANDONADO` (Clicou no checkout e não comprou) · `WEB_NAO_COMPARECEU_2D` (Não compareceu em 2 dias) · `UPSELL_NAO_COMPROU` (Saiu do upsell sem comprar) · `RECEPTIVO_CONTEUDO_PRODUTO` (Receptivo: viu conteúdo de produto) · `FRONT_23H` (Front 23h: comprou o front e recebeu o disparo) · `AREA_MEMBROS_THERMO` (Área de membros: Thermo Dose) · `AREA_MEMBROS_DOSE_VIDA` (Área de membros: Dose Vida) · `CONSULTA_INDIVIDUAL` (Pediu consulta individual) · `POS_WEBINAR` (Pós-webinário (kit)) · `RECUPERACAO_SUPER_COMBO` (Recuperação: Super Combo) · `INSTAGRAM_DIRECT` (Direct do Instagram) · `POS_SUPORTE` (Pós-suporte (dia seguinte))
- **rotasSdr:** `CHECKOUT_DIRETO` (Link do checkout direto) · `GIOVANNI_WHATSAPP` (Giovanni (WhatsApp)) · `THIAGO_LIGACAO` (Thiago (ligação)) · `SO_AGENTE_SDR` (Só agente SDR)
- **disparos:** `D1_ENVIADO` (D+1 enviado) · `FOLLOWUP_1` (Follow-up 1) · `FOLLOWUP_2` (Follow-up 2)
- **engajamentoComercial:** `RESPONDEU` (Respondeu) · `MANDOU_AUDIO` (Mandou áudio) · `SEM_RESPOSTA_48H` (48h sem resposta)
- **motivosPerda:** `SEM_ORCAMENTO` (Sem orçamento) · `SEM_FIT` (Sem fit) · `SEM_URGENCIA` (Sem urgência) · `SEM_AUTORIDADE` (Sem autoridade para decidir) · `ESCOLHEU_CONCORRENTE` (Escolheu concorrente) · `SEM_RESPOSTA` (Sem resposta) · `DADO_INVALIDO` (Dado inválido) · `JA_E_CLIENTE` (Já é cliente) · `SAUDE_SEM_OFERTA` (Condição de saúde sem oferta) · `NAO_REGISTRADO` (Não registrado (só migração))
- **fontesRegistro:** `ANOTACAO` (Anotação do vendedor) · `CONVERSA` (Conversa no WhatsApp) · `LIGACAO` (Ligação)
- **tiposEvento:** `QUIZ_RESPONDIDO` (Quiz respondido) · `COMPRA_APROVADA` (Compra aprovada) · `CARRINHO_ABANDONADO` (Carrinho abandonado) · `PIX_GERADO_NAO_PAGO` (PIX gerado e não pago) · `REEMBOLSO` (Reembolso) · `ANAMNESE_CONVITE_ENVIADO` (Convite da anamnese enviado) · `ANAMNESE_PREENCHIDA` (Anamnese preenchida) · `ACESSO_MAGIC_LINK_ENVIADO` (Magic link enviado) · `ACESSO_ENTREGA_ADICIONADA` (Entrega adicionada) · `ACESSO_ENTREGA_ERRO` (Entrega com erro) · `UPSELL_VIU_VIDEO` (Upsell: viu o vídeo) · `UPSELL_CLICOU` (Upsell: clicou no link) · `UPSELL_COMPROU` (Upsell: comprou) · `CADEMI_PRIMEIRO_ACESSO` (Cademi: 1º acesso) · `CADEMI_AULA_ASSISTIDA` (Cademi: aula assistida) · `CADEMI_VIU_CONTEUDO_PRODUTO` (Cademi: viu aula ou ebook de produto) · `WEB_CONVIDADA` (Webinário: convidada) · `WEB_COMPARECEU` (Webinário: compareceu) · `WEB_SAIU_ANTES_PITCH` (Webinário: saiu antes do pitch) · `WEB_VIU_PITCH` (Webinário: viu o pitch) · `WEB_CLICOU_CHECKOUT` (Webinário: clicou no checkout) · `COM_DISPARO_ENVIADO` (Comercial: disparo enviado) · `COM_RESPOSTA_RECEBIDA` (Comercial: resposta recebida) · `COM_GANHO` (Comercial: ganho) · `COM_PERDA` (Comercial: perda)
- **etapasEvento:** `QUIZ` (Quiz) · `CHECKOUT` (Checkout) · `ANAMNESE` (Anamnese) · `ACESSO` (Acesso) · `UPSELL` (Upsell) · `AREA_MEMBROS` (Área de membros) · `WEBINARIO` (Webinário) · `COMERCIAL` (Comercial)
- **fontesEvento:** `INLEAD` (Inlead) · `HOTMART` (Hotmart) · `BRAIP` (Braip) · `FORMULARIO_ANAMNESE` (Formulário da anamnese) · `CADEMI` (Cademi) · `HOTWEBINAR` (HotWebinar) · `SENDFLOW` (SendFlow) · `MANYCHAT` (ManyChat) · `CHATWOOT` (Chatwoot) · `GHL` (GHL) · `CRM` (CRM (Twenty)) · `OUTRO` (Outro)
- **etapasVenda:** `FRONT` (Front) · `UPSELL` (Upsell) · `WEBINARIO` (Webinário) · `RECUPERACAO` (Recuperação) · `COMERCIAL` (Comercial) · `METEORICO` (Meteórico) · `SUPORTE` (Suporte)
- **statusCompra:** `APROVADA` (Aprovada) · `REEMBOLSADA` (Reembolsada) · `CHARGEBACK` (Chargeback) · `CANCELADA` (Cancelada)
