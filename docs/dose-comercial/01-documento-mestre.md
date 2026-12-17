# CRM Comercial da Dose Saudável — Documento-mestre

17/12/2026 · Raphael Ciolette (Head de Infra Comercial)
Projeto Dose Saudável, sem vínculo com a ROI Ventures.

Este documento junta o que já foi decidido sobre o Comercial e explica como isso vira o CRM. O CRM é o Twenty, a partir deste repositório (`CRM-Dose`). Os campos, as listas e o pipeline ficam em um único arquivo, o modelo (`dose-apps/comercial/modelo/modelo-crm.json`). Dele saem o código do app e o [dicionário](02-dicionario-crm.md).

## 1. O que o CRM precisa resolver

O time Comercial converte em produto físico (Thermo Dose e Dose Vida) as leads que não compraram no upsell nem no webinário. A meta é sair de ~1% para 5% de conversão, com 80 a 90% do processo feito por IA.

Para isso, o CRM precisa:

1. Abrir o perfil da lead e mostrar a jornada inteira, do anúncio até o contato.
2. Dizer ao vendedor quem atender primeiro: faixa A–E, cenário de entrada, próxima ação.
3. Registrar o que acontece na conversa: tentativas, resposta, rota do SDR, ganho ou perda com motivo.
4. Devolver esses resultados para recalibrar o leadscore e os testes A/B.

## 2. Quem usa e quem escreve

| Quem | Papel no CRM |
|---|---|
| Raphael | Dono do modelo; decide campos, listas e integrações |
| Thiago | Vendedor por ligação; leads A e parte das B |
| Giovanni | Vendedor por WhatsApp; leads C e parte das B |
| Agente SDR | Abre o D+1, qualifica, define a rota; trabalha D e E sozinho |
| Agente de Suporte | Lê o perfil e grava eventos de acesso; não vende |
| Integração (n8n) | Escreve tudo que vem do Supabase: eventos, score, compras |
| Marina | Não opera o CRM; valida pesos do score e o RAG |
| Pedro | Define preços e prioridades |
| Vitor | Dono da infra geral e do Supabase |
| Jonas | Aquisição; dono da convenção de nomes de campanha |

Regra de escrita: o que é fato da jornada (evento, compra, score) chega pela integração. O que é julgamento do vendedor (motivo de perda, próxima ação, ajuste de score) é preenchido no CRM. O vendedor não edita o que veio do Supabase.

## 3. Fontes da verdade

| Dado | Onde vive | O CRM recebe |
|---|---|---|
| Pessoa, eventos brutos, respostas de quiz e anamnese | Supabase da monetização | Eventos resumidos e marcadores derivados |
| Score e faixa | Calculados no Supabase | `quaScore`, `quaTier`, `quaFit`, `quaEngajamento` |
| Compras | Hotmart e Braip → Supabase | Objeto **Compra** e campos `trx*` / `prd*` |
| Acesso e engajamento na área de membros | Cademi | Eventos `CADEMI_*` e `ACESSO_*` (depende de a Cademi expor) |
| Webinário | HotWebinar → Supabase | Eventos `WEB_*` e `jorEventosWebinario` |
| Ação comercial | CRM (Twenty) | É a fonte da verdade |
| Conversas de WhatsApp | ManyChat ou Chatwoot (a decidir onde centralizar) | IDs e eventos `COM_*` |

**LGPD:** respostas de quiz e anamnese são dado de saúde. Ficam só no banco restrito do Supabase. O CRM recebe só categorias derivadas (faixa etária, objetivo declarado, score e faixa). Nenhum campo do CRM guarda resposta crua, diagnóstico, remédio ou tratamento.

## 4. Jornada da lead

1. **Anúncio → quiz (Inlead).** As respostas classificam a lead antes da compra. Quem não compra recebe score para o SDR abordar depois.
2. **Checkout R$ 37 (Hotmart).** Quem não compra vai ao time de Recuperação (webinário de carrinho abandonado, combo R$ 197 ou 297, a confirmar).
3. **Anamnese.** O WhatsApp pede a ficha; quem preenche recebe o magic link da Cademi.
4. **Upsell (R$ 99).** Vídeo e checkout no fim da anamnese, já com os encapsulados.
5. **Webinário (quando ativo).** Diário gravado e live de segunda. Separa quem assistiu, saiu antes do pitch, viu o pitch e clicou no checkout.
6. **Comercial.** Entra à meia-noite, quando o time de Webinário encerra. Com webinários pausados, entra logo após o upsell sem compra.

### Cenários de entrada no Comercial (`comCenarioEntrada`)

| Valor | Quando | Objetivo do D+1 |
|---|---|---|
| `WEB_SAIU_ANTES_PITCH` | Entrou e saiu antes do pitch | Entender por que saiu |
| `WEB_VIU_PITCH_SEM_CLIQUE` | Viu o pitch e não clicou | Entender desinteresse ou dúvida |
| `WEB_CHECKOUT_ABANDONADO` | Clicou no checkout e não comprou | Achar o motivo e recuperar |
| `WEB_NAO_COMPARECEU_2D` | 2 dias de convite sem presença | Entender por que não foi |
| `UPSELL_NAO_COMPROU` | Sem webinário ativo, saiu do upsell | Qualificar pela anamnese |
| `RECEPTIVO_CONTEUDO_PRODUTO` | Viu aula ou ebook de produto | Aproveitar o interesse |

Regras que o CRM precisa respeitar:

- Comercial só aborda lead da live depois que ela termina.
- Comprador sai da régua na hora (o evento `COMPRA_APROVADA` fecha a oportunidade como Ganha).
- A primeira oferta nunca contradiz o valor do webinário da véspera (`comValorVespera`).
- Lead sem interação em 48h segue para a próxima etapa; se combinou algo ("pago quinta"), o vendedor mantém.

## 5. Leadscore

Score de 0 a 100 = **Fit** (quiz + anamnese) + **Engajamento** (comportamento). A mecânica é construída agora; os pesos são validados com a Marina e testados contra os compradores reais.

- **Fit:** dinheiro pesa mais (renda, já investiu em tratamento, caneta emagrecedora, remédios). Depois necessidade e urgência (idade, o que mais incomoda, tentativas anteriores).
- **Engajamento:** acessou a Cademi, tempo até o 1º acesso, aulas, upsell clicado, webinário assistido, pitch visto, checkout clicado.
- **Recalibragem:** motivos de ganho e perda; cada versão da fórmula fica em `quaVersaoFormula`.

| Faixa | Pontos | Quem trabalha | Canal |
|---|---|---|---|
| A | 80–100 | Thiago | Ligação |
| B | 65–79 | Thiago ou Giovanni, conforme o comportamento | Ligação ou WhatsApp |
| C | 45–64 | Giovanni | WhatsApp |
| D | 25–44 | Agente SDR; passa para humano só se esquentar | WhatsApp |
| E | 0–24 | Só agente SDR, ou não trabalhada | WhatsApp |

O vendedor pode ajustar o score em −20 a +20 (`quaAjusteManual`), sempre com motivo. O CRM bloqueia ajuste sem motivo.

## 6. O modelo no Twenty

O Twenty já traz **Pessoas**, **Empresas** e **Oportunidades**. O modelo usa Pessoa para a lead, Oportunidade para cada passagem pelo Comercial e cria dois objetos novos.

| Objeto | O que é | Uma por |
|---|---|---|
| Pessoa (padrão) | A lead/aluna, com origem, jornada, score, produtos e controle | E-mail |
| Oportunidade (padrão) | Uma passagem da lead pelo Comercial | Entrada no Comercial |
| **Evento da jornada** (novo) | Um fato observável: quiz, compra, anamnese, acesso, webinário, disparo | Fonte + ID externo |
| **Compra** (novo) | Uma compra, com produto, etapa de venda, valor e status | ID da transação |

Relações: Evento → Pessoa; Compra → Pessoa; Compra → Oportunidade (quando a venda foi do Comercial).

Os campos seguem as categorias do Blueprint de Receita, com prefixo no nome da API para achar rápido:

| Prefixo | Categoria | Exemplos |
|---|---|---|
| `id` | Identificação | `idSupabase`, `idCademi`, `idChatwoot` |
| `org` | Origem e atribuição | `orgCanalPrimeiro`, `orgCampanhaAtual` |
| `jor` | Jornada | `jorEtapaAtual`, `jorMarcos`, `jorEventosWebinario` |
| `eng` | Engajamento | `engViuPitch`, `engResumoJornada` |
| `qua` | Qualificação | `quaTier`, `quaScore`, `quaAjusteManual` |
| `trx` | Transacional | `trxLtv`, `trxQtdCompras` |
| `prd` | Produto e entrega | `prdComprado`, `prdAtivo`, `prdEntregaConfirmada` |
| `plt` / `ctl` | Plataforma e controle | `ctlSuprimido`, `ctlTeste`, `ctlOrigemEscrita` |
| `com` | Comercial (na Oportunidade) | `comEtapa`, `comCenarioEntrada`, `comMotivoPerda` |

A lista completa, com tipo, tempo do dado e quem escreve, está no [dicionário](02-dicionario-crm.md).

### Pipeline Comercial (`comEtapa`)

A etapa muda quando a lead faz algo observável, não quando o vendedor quer.

| Etapa | Entra quando | Quem move |
|---|---|---|
| Nova | A lead entrou no Comercial com cenário e faixa | Integração |
| Contatada | Primeira tentativa registrada | SDR ou vendedor |
| Conectada | A lead respondeu | SDR ou vendedor |
| Proposta recebida | A lead abriu ou respondeu à condição | Vendedor |
| Ganha | Pagamento aprovado chegou do checkout | Integração |
| Perdida | Motivo obrigatório, ou fim da cadência | Vendedor ou automação |

Cada motivo de perda tem um dono, para o relatório semanal: `SEM_ORCAMENTO` e `SEM_FIT` → Aquisição e quiz; `SEM_URGENCIA` e `SEM_AUTORIDADE` → discurso comercial; `ESCOLHEU_CONCORRENTE` → oferta; `SEM_RESPOSTA` → cadência; `DADO_INVALIDO` → formulário.

### Views que já vêm no app

- **Pipeline Comercial:** kanban das oportunidades por etapa.
- **Leads por faixa:** kanban das pessoas por A–E.
- **Todos os eventos** e **Todas as compras:** tabelas dos objetos novos, com item no menu.

## 7. Como os dados entram

```
Hotmart · Braip · Inlead · Cademi · HotWebinar · WhatsApp
                    │ webhooks
                    ▼
          Supabase da monetização  ← fonte da verdade (score calculado aqui)
                    │ n8n (tempo real + lote diário)
                    ▼
        CRM Twenty (API REST/GraphQL)  ──►  vendedores, SDR, Suporte
                    │ webhook de saída (etapa, perda, ganho)
                    ▼
          Supabase (volta para recalibrar o score)
```

Contrato da integração (vale para todo fluxo que escreve no CRM):

1. Procura a pessoa pelo e-mail; se não achar, pelo telefone. Nunca cruza os dois.
2. Campo de tempo **primeiro** só grava se estiver vazio. **Acumulado** soma sem duplicar e nunca remove.
3. Evento e compra só entram uma vez: fonte + ID externo é a trava.
4. Datas vêm da hora do fato na origem, nunca da hora da gravação.
5. Toda escrita carimba `ctlUltimaExecucao` e `ctlOrigemEscrita`.
6. Se faixa ou etapa chegar vazia, o fluxo para e alerta.
7. Lead com `ctlSuprimido` ou `ctlTeste` não entra em disparo nem em relatório.

## 8. Plano de implantação

| Passo | O quê | Depende de |
|---|---|---|
| 1 | Revisar este documento e o dicionário; fechar as listas em aberto (seção 9) | Raphael, Pedro, Jonas |
| 2 | Subir o Twenty na VPS da Dose (Docker Compose do repo, `packages/twenty-docker`), com domínio, HTTPS e backup do Postgres | Vitor (infra) |
| 3 | Criar o workspace da Dose e uma chave de API só para a integração | Passo 2 |
| 4 | Instalar o app: em `dose-apps/comercial`, `twenty auth login` na VPS e `twenty app apply --create` | Passo 3 |
| 5 | Convidar Thiago e Giovanni como membros (viram o "Responsável" da oportunidade) | Passo 3 |
| 6 | n8n: fluxo de pessoas e eventos do Supabase → CRM, com o contrato da seção 7 | Acesso ao Supabase (Vitor) |
| 7 | n8n: fluxo de entrada no Comercial (cria a oportunidade com cenário, faixa e valor da véspera) | Passo 6 |
| 8 | Webhook de saída do CRM → Supabase (etapa, ganho, perda) | Passo 7 |
| 9 | Decidir onde centralizar o WhatsApp (ManyChat ou Chatwoot) e ligar ao CRM | Mapeamento dos dois |
| 10 | Revisão de 30 dias: campos com menos de 20% de preenchimento saem ou são justificados | 30 dias de uso |

A instância de testes e a da VPS devem ser separadas de qualquer outro projeto.

## 9. Pendências que mudam o modelo

- Nomes finais dos produtos e preços do Thermo Dose e do Dose Vida (lista `produtos`).
- Combo da recuperação: R$ 197 ou R$ 297.
- Faixas etárias e categorias de "objetivo declarado" (dependem do inventário do quiz).
- Confirmar se o quiz coleta e-mail.
- Confirmar o que a Cademi expõe (magic link, 1º acesso, aulas); sem isso, os campos de Cademi ficam vazios.
- Mapear ManyChat × Chatwoot e decidir onde ficam as conversas.
- Catálogo de objeções (hoje `comObjecaoPrincipal` é texto livre).
- Validar pesos e faixas do score com a Marina.
- Acesso de leitura ao AtoZ do Jonas (dados de Aquisição).

## 10. Referências

- Chat "Projeto comercial Dose Saudável" (17/12/2026) e os docs: Plano de execução, Agente de Suporte/CS, Dados, leadscore e CRM, Estrutura operacional.
- Docs 37 e 38 de setembro (Plano de organização e Dicionário do GHL, Blueprint de Receita). O modelo aproveita o dicionário 38 e troca o GHL pelo Twenty.
- Guia de apps do Twenty: `packages/twenty-agent-skills/references/develop-app/`.
