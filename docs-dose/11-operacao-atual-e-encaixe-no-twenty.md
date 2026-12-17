# 11 — Operação atual da DOSE (15/12/2026) e onde o Twenty se encaixa

> **Análise**, não decisão. Fontes: `DOCUMENTACAO-COMERCIAL-15-12att.md` e `DOCUMENTACAO-SUPORTE-15-12att.md`, retratos de 15/12/2026 mantidos pelo Raphael **fora deste repositório**. Elas têm telefones e nomes de leads, por isso não foram copiadas para cá. Quem não tiver acesso a esses arquivos deve pedi-los ao Raphael.
> **Atenção:** os nomes de campos e etapas propostos aqui são anteriores ao modelo oficial (`dose-apps/comercial`, decisões de 17/12). Onde divergirem, vale o modelo. O plano de execução está no [doc 12](12-plano-migracao-ghl-e-integracao.md).
> Este doc resume só o que importa para o desenho do CRM e ajusta o [blueprint](10-blueprint-crm-dose.md) ao funil real.

## 1. A operação em uma tela
- **Entradas da lead:**
  - compra de produto de entrada (front), com disparo 23 horas depois;
  - botões da área de membros (Thermo Dose, Dose Vida, consulta);
  - webinário (Hotwebinar);
  - Direct do Instagram (ManyChat).
- **Atendimento:** robôs no n8n com a API do Claude, falando como a nutricionista. Casos difíceis vão para uma dash de aprovação (Vercel).
- **Canal:**
  - **comercial:** desde 15/12, só o Chatwoot (uma caixa de WhatsApp oficial);
  - **suporte:** outro Chatwoot, separado, com três robôs (Suporte Geral, Acompanhamento 90D e Direct).
- **Venda:** Braip, Hotmart e Assiny → um fluxo n8n que padroniza a venda e a grava no banco de vendas (Supabase), na dash de vendas (Lovable), na planilha mensal, no GHL (etiqueta e Ganho) e no Chatwoot (etiqueta de pago).
- **Meta do comercial:** 10 ou mais vendas por dia e mais de R$ 1.000 por dia.

## 2. Onde está o "CRM" hoje: espalhado em sete lugares
| Função de CRM | Onde está hoje | Problema |
|---|---|---|
| Cadastro do contato | GHL (e uma cópia no Chatwoot) | Lead nova que entra pelo Chatwoot **não ganha contato no GHL** |
| Segmentação | **429 etiquetas** no GHL, copiadas para o Chatwoot | Etiqueta faz papel de estágio, de fluxo, de produto comprado e de trava do robô |
| Funil | Pipelines do GHL (Novo Lead → Em conexão → Conectado → Proposta → Ganho) **e** pastas do Chatwoot (fluxo → Valores enviados → Link → Pago) | Dois funis paralelos, nenhum com **Perdido** |
| Vendas | Supabase (bloqueado no plano grátis em 14/12), planilha e Lovable | Três cópias; os KPIs de funil estão desligados |
| Paciente do 90D | Planilha de pacientes + Redis (fase e histórico) | Sem visão única da cliente |
| Filas e cards | Tabelas do n8n | São operacionais, ficam fora do CRM, e está certo assim |
| Memória dos robôs | Redis | É operacional, fica fora do CRM, e está certo assim |

**Conclusão:** desde 15/12 o GHL **só faz** cadastro, etiquetas, pipelines e Ganho, porque o envio de mensagens saiu dele. Esse é exatamente o papel que o Twenty cumpre. E o motivo da saída (a carteira do GHL zerou duas vezes em três dias) não existe numa instalação própria.

## 3. O que o Twenty substituiria, e o que não
| Peça | Com o Twenty |
|---|---|
| GHL (contatos, etiquetas, pipelines, Ganho) | **Substitui.** Person, Opportunity, views Kanban e campos tipados |
| Chatwoot (caixas de WhatsApp) | **Não substitui.** O Twenty não é inbox de WhatsApp. O app `twenty-apps/public/whatsapp` segue pendente de estudo ([PENDENTES](PENDENTES.md)) |
| Robôs, filas, Redis, dash de aprovação | Continuam no n8n. O robô passa a **ler e gravar** estágio e campos no Twenty pela API |
| Supabase de vendas | Pode continuar como BI. Alternativa: o Twenty guarda as vendas como Opportunity `WON`, alivia o Supabase e vira a fonte do card "vendas do dia" |
| Planilha de vendas | Pode virar uma view ou exportação do Twenty (decisão do Raphael) |
| Suporte (tickets) | Fica no Chatwoot. O CRM recebe só o **resultado** que importa para venda e retenção (veja a §6) |

## 4. Das 429 etiquetas para campos (proposta)
Regra do blueprint: **estágio ≠ origem ≠ fluxo ≠ tag**. As etiquetas do comercial se dividem assim:

| Etiquetas de hoje | Vira no Twenty | Tipo |
|---|---|---|
| `valores-enviados`, `valores-fluxo-novo`, `link-pagamento`, `pago-*` | `Opportunity.stage` | SELECT |
| `disparo-23h-front`, `fluxo-novo-td/dv`, `acomp-indiv`, `doisindividual`, `disparo-webnar-*`, `*-supercombo`, `recuperacao-dash` | `Opportunity.salesFlow` | SELECT |
| `pago-acomp90`, `pago-consulta`, `pago-thermodose-…`, `acompanhamento-90-dias` | `Opportunity.product` (WON) + `Person.customerProducts` | SELECT / MULTI_SELECT |
| `atendimento-manual` | `Person.botPaused` | BOOLEAN (só a dash e o Raphael mudam) |
| `nao-mostrar-dash` | `Opportunity.stage = LOST` ou `Person.botPaused` | — |
| `black-friday`, edições de webinário, campanhas | `Person.tags` | MULTI_SELECT, só para segmentação de verdade |

`valores-fluxo-novo` "nunca sai" porque hoje é a única memória de que a lead viu preço. No Twenty essa memória é o campo `priceSentAt` (DATE_TIME), e a etiqueta deixa de ser necessária.

## 5. Blueprint ajustado ao funil real
### Opportunity
| Campo | Valores (value = contrato, nunca renomear) |
|---|---|
| `stage` | `NOVO`, `EM_CONEXAO` (disparo enviado), `CONECTADO` (respondeu), `VALORES_ENVIADOS`, `LINK_ENVIADO`, `WON`, `LOST` |
| `salesFlow` | `FRONT_23H`, `AREA_MEMBROS_THERMO`, `AREA_MEMBROS_DOSE_VIDA`, `CONSULTA`, `POS_WEBINAR`, `SUPER_COMBO`, `INSTAGRAM_DIRECT`, `RECUPERACAO`, `POS_SUPORTE` |
| `product` | `ACOMP_90D`, `ACOMP_90D_BASICO` (R$ 127, sem dieta personalizada), `ACOMP_30D`, `CONSULTA_INDIVIDUAL`, `THERMO_6M/3M/1M`, `DOSE_VIDA_6M/3M/1M`, `SUPER_COMBO`, `RITUAL_CHAS` |
| `amount` | valor **sem juros**, que é a regra do fluxo de vendas |
| `lostReason` | `DINHEIRO` (a principal objeção, segundo o estudo de 373 vendas), `VAI_PENSAR`, `CONSULTAR_PARCEIRO`, `SEM_RESPOSTA`, `SAUDE_SEM_OFERTA`, `FORA_DO_BRASIL`, `JA_E_CLIENTE`, `OUTRO` |
| `priceSentAt`, `linkSentAt`, `wonAt`, `lostAt` | DATE_TIME. Medem o "compra em até 1 dia depois de ver o preço" (79%) |
| `promisedPaymentDate` | DATE. Substitui o "Lembrete · data" |
| `externalOrderId` | TEXT Unique (id do pedido na Braip, Hotmart ou Assiny) |
| `utmSource`, `src` | TEXT. **Copiados do link, nunca reescritos** (regra das UTMs) |

Pipelines (views Kanban de Opportunity): "Comercial — todos", e uma por `salesFlow` principal (Front 23h, Thermo/DV, Consulta). Assim os sete pipelines do GHL viram **filtros de um só campo**.

### Person
| Campo | Observação |
|---|---|
| `phones` (padrão) | Normalizado (+55…). **Corrigido em 17/12:** a decisão registrada é "e-mail é a chave, telefone casa duplicados" (`docs/dose-comercial/04-decisoes.md`); o `emails` da Person já é único no Twenty. O telefone serve de busca, não de chave |
| `externalIdGhl`, `chatwootContactId` | TEXT Unique, para o período de convivência |
| `lifecycleStage` | `LEAD`, `CONECTADA`, `CLIENTE`, `CLIENTE_90D`, `EX_CLIENTE`, `DESCARTADA` |
| `botPaused` | BOOLEAN |
| `leadScore` | NUMBER. O estudo de compradoras já tem a pontuação, que ainda não está ligada |
| `customerProducts` | MULTI_SELECT. Trava de oferta: quem tem `ACOMP_90D` **nunca recebe oferta** |
| `tags` | MULTI_SELECT, só para campanha e segmentação |

### Dados sensíveis (LGPD): fora do CRM ou trancados
A ficha de anamnese (ocupação, interesse, saúde) e as fichas do 90D são **dado de saúde**. Proposta: **não levar para o Twenty**. Se for preciso filtrar por elas, levar só um derivado neutro, por exemplo `disparoElegivel` (BOOLEAN), e nunca o motivo. Se algum dia entrar algo, usar um objeto separado com permissão de campo restrita e fora dos webhooks ([02 §permissões](02-modelo-de-dados.md)).

## 6. Suporte e 90D no CRM (mínimo útil)
- **Não** migrar os tickets: o Chatwoot do suporte continua sendo a ferramenta, e a regra "suporte e comercial nunca se misturam" fica intacta.
- O CRM recebe só três sinais, por n8n:
  - **pediu reembolso:** Opportunity `LOST` com o motivo `REEMBOLSO`, ou o campo `refundRequestedAt` na venda;
  - **virou paciente do 90D:** `lifecycleStage = CLIENTE_90D`;
  - **venda pós-suporte:** `salesFlow = POS_SUPORTE` (hoje é o card "Suporte" da dash de vendas).
- A fase do 90D (boas-vindas → fichas → plano liberado) pode virar um objeto `Acompanhamento` com `phase` SELECT, **sem** o conteúdo das fichas. Fica para uma segunda etapa.

## 7. Riscos de integração (o que as lições da DOSE dizem sobre o Twenty)
| Lição registrada nas docs | Como fica no Twenty |
|---|---|
| "Quando acaba crédito, tudo para" (GHL, Meta, Claude) | Instalação própria não tem carteira. O risco vira **infra**: Postgres, Redis e backup. Na nuvem paga também não há saldo por mensagem |
| "Nó depois do envio precisa seguir mesmo com erro" | O webhook do Twenty **não tem retentativa** e descarta o que passar de 60 por minuto ([05](05-webhooks.md)). O n8n precisa responder 200 rápido e rodar uma reconciliação periódica |
| GHL: 200 mil chamadas por dia | Twenty: 100 requisições por minuto por workspace por padrão. A instalação própria ajusta em `API_RATE_LIMITING_LONG_LIMIT`. Use `/rest/batch` com `upsert=true` (até 200 registros por chamada) |
| "Sempre referenciar credencial pelo identificador" | Use uma API key por integração, cada uma com role própria (`integ-n8n`, `agente-leitura`) |
| Lead do Chatwoot sem contato no GHL | O mesmo buraco aparece no Twenty se o upsert não vier **do evento do Chatwoot**. Upsert por `whatsappE164` em todo evento de conversa nova |
| Tudo já roda no Railway (n8n, dois Chatwoots, Postgres) | O Twenty cabe no mesmo padrão: server, worker, Postgres e Redis ([09](09-self-host-e-operacao.md)) |

## 8. Pontos que as duas docs deixam em conflito (para o Raphael)
1. **Promessa de quilos:**
   - comercial: "Emagrecimento: 2 a 5 kg por semana";
   - suporte: "nunca prometem quilos nem prazo".
   Além de serem regras opostas, prometer resultado de peso num atendimento automatizado é risco regulatório e de reclamação. Vale padronizar.
2. **Thermo Dose na gravidez "sem contraindicação"** aparece nas duas docs como regra do robô. É uma afirmação de saúde dita por um robô: vale confirmar com a nutricionista e com o rótulo.
3. **O mesmo número de WhatsApp aparece nos dois Chatwoots.** No comercial ele está como caixa 1, "não é nossa"; no suporte, como caixa 10, "número certo para disparos". Confirmar se é o mesmo número conectado em duas contas, o que pode duplicar eventos.
4. **Infra canônica desatualizada:** o `CLAUDE.md` do workspace lista SendFlow e GHL para régua e WhatsApp, mas o comercial roda no Chatwoot desde 15/12. Registrar em `ds-revenue-dash/docs/decisoes.md`.
5. **Dados pessoais nas próprias docs:** a §16 da doc comercial cita leads pelo primeiro nome com datas de pagamento. Isso vai contra a regra "nome de aluna nunca em nota". Sugestão: trocar por um id interno.
6. **"Supabase de vendas":** não está claro se é o projeto `yranygycivwfubjrrpve` (o do painel de receita) ou outro. A conferir.

## 9. Caminho sugerido (se o Twenty for adotado)
1. **Piloto em sombra:** o fluxo de vendas e os eventos do Chatwoot passam a gravar **também** no Twenty (upsert por telefone), sem desligar o GHL.
2. Por 1 ou 2 semanas, comparar Ganho no GHL × `WON` no Twenty × planilha.
3. Passar a leitura do robô (etiqueta → fluxo) para os campos `salesFlow` e `stage`.
4. Desligar a escrita no GHL. Manter o GHL só para o Hotwebinar Recuperação até migrá-lo.
5. Ligar os relatórios de ganho e perda por `lostReason` e `salesFlow`, que hoje não existem.

Cada passo é escrita em plataforma: precisa do "pode" do Raphael.
