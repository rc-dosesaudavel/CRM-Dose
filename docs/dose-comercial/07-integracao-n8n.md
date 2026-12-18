# Integração n8n ↔ CRM Comercial (especificação)

17/12/2026 · Só especificação. Nenhum fluxo foi criado nem publicado no n8n; criar, ligar e publicar fica com o Raphael.

Segue o contrato da seção 7 do [documento-mestre](01-documento-mestre.md), o plano do [docs-dose/12](../../docs-dose/12-plano-migracao-ghl-e-integracao.md) e o comportamento real do webhook do Twenty ([docs-dose/05](../../docs-dose/05-webhooks.md)). Nomes de campo são os da API do CRM (modelo 0.2.0).

## 0. Regras comuns a todos os fluxos

| Regra | Como |
|---|---|
| Chave da pessoa | Procurar por e-mail (`emails.primaryEmail`, único no Twenty); se não achar, por telefone normalizado `+55…`. Nunca casar e-mail de uma com telefone de outra; se os dois apontarem para pessoas diferentes, parar e alertar |
| Idempotência | `eventoJornada.idExterno` = `FONTE:id` (ex.: `HOTMART:HP123`), `compra.idTransacao`, `person.idSupabase`, `person.idGhl`, `opportunity.idGhlOportunidade` são únicos; gravar com `POST /rest/batch/<objeto>?upsert=true` |
| Tempo do dado | **primeiro**: ler antes e só gravar se vazio · **atual**: sobrescrever · **acumulado**: unir com o que já existe, sem duplicar e sem remover |
| Data | Sempre a hora do fato na origem, em ISO com fuso; nunca a hora da gravação |
| Carimbo | Toda escrita grava `ctlUltimaExecucao` = `workflow:execução:timestamp` e `ctlOrigemEscrita` (`N8N_SYNC`, `N8N_LOTE`, `AGENTE_IA` ou `MIGRACAO_GHL`) |
| Bloqueios | `ctlSuprimido` ou `ctlTeste` = verdadeiro: não cria oportunidade nem disparo |
| Saúde e LGPD | Nunca enviar resposta crua de quiz, anamnese, fichas do 90D, sintoma, remédio ou condição. Só categorias derivadas. `eventoJornada.detalhe` só texto não clínico |
| Limites do Twenty | 100 requisições por minuto por workspace; lote de até 200 registros. Fila com pausa e nova tentativa em 429 (3 tentativas, espera crescente) |
| Credenciais | Chave `integ-n8n` só na credencial do n8n (origem: Supabase Vault). Nada de chave colada no código do nó |
| Alerta | Falha depois das tentativas vai para uma Data Table `crm_falhas` (fluxo, id externo, erro, quando) e avisa no WhatsApp do Raphael pela caixa de avisos do suporte. Sem dado pessoal no aviso: só contagem e id |

## 1. Supabase / vendas → CRM em tempo real (pessoa, evento e compra)

- **Gatilho:** webhook chamado logo depois que a origem grava. Hoje: fluxo "Vendas (Braip + Assiny + Hotmart) → Dashboard + Planilha + GHL" (`gwH8dRe0pQIG2jqd`) para compras; `core.events` do Supabase da monetização (Inlead, Cademi) por trigger com `pg_net` ou leitura a cada 5 min por `id > último lido`.
- **Origem:** banco de vendas ("Dose Saudável Vendas", tabela `vendas`) para compras; `core.events` + `core.identities` para eventos. Enquanto o banco de vendas estiver bloqueado, usar a consulta direta ao Postgres já existente (`wgEBM97va8p9H75a`).
- **Passos:**
  1. Resolver a pessoa pela regra da chave. Se não existir, criar com `emails`, `phones`, `idSupabase` e os campos de origem.
  2. Gravar o **Evento da jornada**: `tipo`, `etapa`, `fonte`, `ocorridoEm`, `idExterno`, `detalhe`, relação `pessoa`.
  3. Se for compra: gravar a **Compra** (`produto`, `etapaVenda`, `valor` sem juros, `gateway`, `status`, `compradoEm`, `idTransacao`, `pessoa`, e `oportunidade` quando a venda foi do Comercial).
  4. Atualizar a pessoa: `trxLtv`, `trxQtdCompras`, `trxUltimaCompraEm` (atual), `prdComprado` (acumulado), `prdAtivo` (atual; sai item em reembolso), `prdEntrada` e `pltGatewayEntrada` (primeiro), `jorMarcos` (acumulado), `jorEtapaAtual` (só avança).
  5. **Compra aprovada fecha a oportunidade aberta da pessoa** como `GANHA` (`comEtapa`), na hora.
- **De/para de produto** (código da plataforma → `produtos`): tabela única numa Data Table `crm_produtos`, mantida pelo Raphael. Código sem de/para vira `OUTRO` e gera alerta.

## 2. Supabase → CRM em lote diário (score e resumo)

- **Gatilho:** agendado às 5h.
- **Origem:** `core.person_state` (score e Tier) só de quem mudou desde a última execução (`updated_at > último lote`).
- **Escreve:** `quaScore`, `quaTier`, `quaFit`, `quaEngajamento`, `quaVersaoFormula`, `quaCalculadoEm`, `quaFaixaEtaria`, `engResumoJornada`, `engWebinariosAssistidos`, `engUltimaLiveEm`, `engViuPitch` (todos atual). Não toca em `quaAjusteManual`.
- **Atenção:** o `person_state` está parado desde 18/10. Este fluxo só faz sentido depois que o cálculo do score voltar a rodar (decisão do Raphael e da Marina). Até lá, desligado.
- **Reconciliação:** no mesmo lote, comparar contagens do dia (compras aprovadas na origem × `compras` no CRM; eventos por tipo) e regravar o que faltar. Diferença acima de 1% gera alerta.

## 3. Entrada no Comercial (cria a Oportunidade)

- **Gatilho:** três portas, todas chamando o mesmo subfluxo "criar oportunidade":
  1. **Meia-noite**, para quem passou pelo webinário do dia e não comprou (cenários `WEB_*`). Só depois que a live termina.
  2. **Logo após o upsell sem compra**, quando não há webinário ativo (`UPSELL_NAO_COMPROU`).
  3. **Operação atual (Chatwoot):** quando a conversa da caixa 4 recebe a etiqueta de fluxo (`disparo-23h-front` → `FRONT_23H`, `fluxo-novo-td` → `AREA_MEMBROS_THERMO`, `fluxo-novo-dv` → `AREA_MEMBROS_DOSE_VIDA`, `acomp-indiv` → `CONSULTA_INDIVIDUAL`, `disparo-webnar-*` → `POS_WEBINAR`, `recuperacao-*` → `RECUPERACAO_SUPER_COMBO`), ou quando o Direct ou o suporte passam a lead (`INSTAGRAM_DIRECT`, `POS_SUPORTE`).
- **Antes de criar:** se a pessoa comprou o produto ofertado nos últimos 10 dias, tem `ACOMP_90D` em `prdAtivo` (trava de oferta), ou já tem oportunidade aberta, **não cria** (no último caso, atualiza a existente).
- **Escreve na Oportunidade:** `name` ("<produto> · <data>"), `comEtapa` = `NOVA`, `comCenarioEntrada`, `comTierEntrada` (foto do Tier), `comProdutoOfertado`, `comValorVespera`, `comEntrouEm`, `comTemplateVersao`, `idGhlOportunidade` (na convivência), `pointOfContact` = pessoa, `owner` pela rota (faixa A → Thiago; C → Giovanni; B pelo comportamento; D e E → agente SDR).
- **Etiquetas do Chatwoot que movem a etapa** (subfluxo "Chatwoot → CRM", disparado pelos fluxos que já põem as etiquetas):

| Etiqueta ou fato | Campo no CRM |
|---|---|
| Disparo enviado | `comEtapa` = `CONTATADA`, `comTentativasContato` +1, `comDisparos` (acumulado) |
| Lead respondeu | `CONECTADA` (fluxo "Eventos Conectado / Proposta", `oJERcuCmZezamiGI`) |
| `valores-enviados` / `valores-fluxo-novo` | `PROPOSTA_RECEBIDA` e `comValoresEnviadosEm` (primeiro) |
| `link-pagamento` | `LINK_ENVIADO` e `comLinkEnviadoEm` (primeiro) |
| `pago-*` ou compra aprovada | `GANHA` (pelo fluxo 1) |
| `lembrete-data` | `comDataPrometida` |

## 4. CRM → Supabase (webhook de saída)

- **Gatilho:** webhook do Twenty para `opportunity.updated` e `opportunity.created`, com segredo HMAC.
- **Validação:** conferir `X-Twenty-Webhook-Signature` = HMAC-SHA256 do segredo sobre `"{timestamp}:{corpo bruto}"`, recusar timestamp com mais de 5 minutos e nonce repetido.
- **Escreve no Supabase** (tabela de destino a criar pelo Vitor, ex.: `crm.oportunidades`): id da oportunidade, `idSupabase` da pessoa, etapa, cenário, Tier de entrada, produto, motivo de perda, motivo de ganho, datas. Upsert pelo id da oportunidade.
- **Uso:** recalibrar o score com ganho e perda e alimentar os relatórios de perda por motivo e por cenário.
- **Por que precisa de reconciliação:** o webhook do Twenty **não reenvia** se o receptor falhar e **descarta** acima de 60 chamadas por minuto. Por isso, um lote às 4h lê `GET /rest/opportunities?filter=updatedAt[gte]:<ontem>` e regrava no Supabase o que faltou.

## 5. Ordem de ligar (piloto em sombra)

1. Fluxo 1 só gravando no CRM, **sem desligar o GHL**. Comparar por 1 a 2 semanas: compras aprovadas na planilha × `compras` × Ganha no GHL.
2. Fluxo 3 (entrada e etiquetas). Os vendedores passam a olhar o kanban do CRM.
3. Fluxo 4 e a reconciliação.
4. Fluxo 2 quando o score voltar a ser calculado.
5. Desligar a escrita no GHL (decisão do Raphael).

## 6. O que não está decidido

- Qual banco de vendas é a fonte oficial depois do bloqueio de 14/12.
- Se o score volta a ser calculado no Supabase e com qual fórmula.
- Tabela de destino no Supabase para o fluxo 4 (Vitor).
- Se a etiqueta `lembrete-data` guarda a data num atributo do Chatwoot (precisa para `comDataPrometida`).
