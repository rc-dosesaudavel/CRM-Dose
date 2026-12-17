> Cópia do zip "DOSE SAUDÁVEL - COMERCIAL" recebido em 17/12/2026, sem nomes de clientes. Retrato de 15/12; o que mudou depois está em [08-sincronizacao-17-12.md](../08-sincronizacao-17-12.md).

# Documentação do atendimento comercial, robôs e infraestrutura

**Dose Saudável · Nutri Marina Cardoso · retrato de 15/12/2026**

De onde vêm as informações deste documento:

- **Ligado ou desligado:** conferido direto no n8n em 15/12/2026. Depois da limpeza do mesmo dia: 116 fluxos na conta comercial, 96 ligados.
- **O que cada coisa faz, regras e histórico:** registros das sessões de trabalho (memórias do projeto e arquivos de passagem).
- O que não deu para conferir ao vivo está marcado como **"a conferir"**.

---

## Sumário

1. [Visão geral em 1 minuto](#1-visão-geral-em-1-minuto)
2. [Como está hoje (15/12)](#2-como-está-hoje-1512)
3. [Ferramentas e contas](#3-ferramentas-e-contas)
4. [Números de WhatsApp e caixas](#4-números-de-whatsapp-e-caixas)
5. [Os robôs](#5-os-robôs)
6. [Fluxos de venda do comercial](#6-fluxos-de-venda-do-comercial)
7. [Produtos, preços e links](#7-produtos-preços-e-links)
8. [Automações de apoio (o que cada uma faz)](#8-automações-de-apoio-o-que-cada-uma-faz)
9. [Painéis e relatórios](#9-painéis-e-relatórios)
10. [Etiquetas, pastas e pipelines](#10-etiquetas-pastas-e-pipelines)
11. [Regras de atendimento](#11-regras-de-atendimento)
12. [Comandos no Claude Code](#12-comandos-no-claude-code)
13. [Pastas e arquivos do projeto](#13-pastas-e-arquivos-do-projeto)
14. [Cuidados técnicos (lições aprendidas)](#14-cuidados-técnicos-lições-aprendidas)
15. [Linha do tempo](#15-linha-do-tempo)
16. [Pendências e limpeza](#16-pendências-e-limpeza)

---

## 1. Visão geral em 1 minuto

O atendimento funciona assim:

1. **A lead chega** por um destes caminhos: comprou um produto de entrada (front) e recebe o disparo 23 horas depois; clicou num botão da área de membros ("quero garantir o meu ThermoDose", "consulta individual"); participou de um webinar; ou chamou no Instagram.
2. **O robô comercial responde** no WhatsApp como se fosse a Marina, seguindo o roteiro do fluxo dela (dores → explicação → oferta → link). Ele usa a API do Claude dentro do n8n.
3. **Quase tudo sai sozinho.** Só os casos delicados (objeção difícil, reclamação, reembolso, áudio que não deu para ler) ficam esperando na **dash de aprovação**.
4. **Automações de proteção** garantem que ninguém fique sem resposta (vigia, repescagem) e que quem recebeu o link seja lembrada (lembrete de link, follow-up de preço).
5. **A venda cai sozinha** na dash de vendas, na planilha, no GHL (etiqueta e Ganho) e no Chatwoot (etiqueta de pago), e a compradora recebe as boas-vindas.
6. **O suporte** (outro Chatwoot) tem robôs próprios: Suporte Geral, Acompanhamento 90 dias e Direct do Instagram.

```
ENTRADAS                    CÉREBRO                         SAÍDAS
Compra do front ─┐
Área de membros ─┤     ┌──────────────────┐      WhatsApp (Chatwoot, caixa Comercial BM04)
Webinar ─────────┼───► │ Robô comercial   │ ───► Dash de aprovação (casos difíceis)
Instagram ───────┤     │ (n8n + Claude)   │      Etiquetas e pastas (Chatwoot) / pipelines (GHL)
Disparos ────────┘     └──────────────────┘
                              │
                 Plataformas de pagamento (Braip, Hotmart, Assiny)
                              │
                 Fluxo de vendas ──► Dash de vendas, planilha, GHL, Chatwoot, boas-vindas
```

**Meta do comercial:** no mínimo 10 vendas por dia e mais de R$ 1.000 por dia.

---

## 2. Como está hoje (15/12)

### O que mudou nos últimos dias

- **13/12:** acabou o saldo da carteira do GHL. Todas as mensagens pelo GHL passaram a falhar.
- **14/12:** o número comercial foi conectado no Chatwoot. À tarde o saldo voltou e tudo voltou para o GHL.
- **15/12 de manhã:** o saldo do GHL acabou de novo. A conta do WhatsApp foi migrada para uma conta nova em real, com o cartão do Giovanni.
- **15/12, 13h15 em diante:** o comercial responde **só pelo Chatwoot, só na caixa 4 "Comercial BM04"** (31 95349-1891). O GHL ficou só para contatos, etiquetas e pipelines.

### Ligado agora

| O que | Situação |
|---|---|
| Robô comercial (responde as leads) | Ligado, pela caixa 4 do Chatwoot |
| Disparo 23h do front | Ligado, só pela Comercial BM04, 30 por rodada de 5 min, teto 3.000 por dia |
| Guarda do modelo do disparo | Ligado (se o modelo virar marketing, para e avisa) |
| Reposição da fila do 23h pelas vendas | Ligado (o ManyChat parou de alimentar a fila em 13/12) |
| Vigia do comercial no Chatwoot | Ligado (lead mais de 10 min sem resposta) |
| Repescagem de avisos perdidos | Ligado (de 2 em 2 min) |
| Etiqueta e aviso de link de pagamento | Ligado |
| Lembrete de link e pagamento efetuado | Ligado (1 h depois do link, mais 9h e 19h) |
| Etiqueta de valores enviados | Ligado |
| Lembrete da data prometida (véspera e no dia) | Religado em 15/12 |
| Boas-vindas na hora do pagamento | Ligado, pelo Chatwoot |
| Aviso de compra não concluída na Braip | Ligado, pelo Chatwoot |
| Rastreio da Braip pelo Chatwoot | Ligado (falta cadastrar o postback na Braip e testar) |
| Fluxo de vendas (Braip, Assiny, Hotmart) | Ligado |
| Robôs do suporte (Suporte Geral, 90D, Direct do Instagram) | Ligados |
| Entrega do acompanhamento 90D (Hotmart) | Ligada (corrigida em 15/12) |
| Login automático da Cademi | Ligado |
| Teste da pergunta de Implicação (SPIN) | Rodando em metade das leads, comparar em 2 ou 3 dias |

### Desligado agora

| O que | Por quê |
|---|---|
| Guardião das leads | Era do GHL. No Chatwoot, o vigia e a repescagem fazem esse papel |
| Rede de segurança e Conferidor do robô | Eram do GHL |
| Vigia do comercial antigo (GHL) | Substituído pelo vigia do Chatwoot |
| Entrada automática pela frase (GHL) | Substituída por regras de automação do próprio Chatwoot |
| Follow-up "viu o preço e sumiu" (os 2 antigos, GHL) | Existe a versão Chatwoot, mas ela está **travada no dia 15/12 até 20h**. Para continuar nos outros dias precisa do seu sim |
| Link enviado sem pagamento (antigo) | Substituído pelo lembrete de link do Chatwoot |
| Aba "Sem resposta" da dash e Reativação (2º disparo) | Eram do GHL |
| KPI Funis e KPI Consulta (dados da dash de KPI) | Desligados em 14/12 por causa do bloqueio do Supabase |
| Instagram Consulta (robô antigo do ManyChat) | Desligado em 08/12 a seu pedido. Não religar sem você pedir |
| Leads quentes, envio de aprovadas | Fluxo antigo da planilha, fora de uso |

### Migração do GHL para o Chatwoot: o que já migrou e o que falta

Conferido no n8n em 15/12 às 17h20.

**Já migrado e funcionando pelo Chatwoot (caixa 4, Comercial BM04)**

| Função | Como era no GHL | Como é agora no Chatwoot |
|---|---|---|
| Receber as mensagens das leads | Automação "Aviso n8n, lead respondeu" | Eventos do Chatwoot avisam o robô na hora |
| Responder as leads | Robô enviava pelo GHL | O mesmo robô envia pela caixa 4 |
| Ler a conversa | Busca no GHL | Leitura da conversa no Chatwoot. O histórico antigo do GHL entrou como nota privada |
| Áudio e imagem da lead | OpenAI lendo anexos do GHL | OpenAI lendo anexos do Chatwoot |
| Entrada no fluxo pela frase | Fluxo de entrada automática (a cada 2 min) | Regras de automação do próprio Chatwoot (na hora) |
| Disparo 23h do front | Etiqueta no GHL disparava o modelo | Modelo `gio_delivery_2` enviado pela caixa 4 |
| Conferir o modelo antes do disparo | Não existia | Guarda do modelo (utility e aprovado) |
| Lead sem resposta | Guardião, rede de segurança e vigia | Vigia do Chatwoot e repescagem |
| Preço enviado | Etiqueta `valores-fluxo-novo` no GHL | Etiqueta e pasta "Valores enviados" |
| Link enviado | Conversa favoritada e aviso | Etiqueta `link-pagamento`, pasta e aviso no seu WhatsApp |
| Lembrete de link | "Link enviado sem pagamento" (9h e 19h) | Lembrete 1 h depois, mais 9h e 19h, e reconhece quem pagou |
| Follow-up de quem viu o preço e sumiu | Dois fluxos (acompanhamento e Thermo/DV) | Um fluxo só, 1 h depois do preço. **Travado no dia 15/12** |
| Lembrete da data prometida | Etiqueta no GHL disparava o modelo | **Religado em 15/12 às 17h20**, já adaptado ao Chatwoot (modelo `gio_delivery_free00`). Confere a cada 30 min. As etiquetas continuam sendo ajustadas no GHL |
| Boas-vindas na compra | Pelo GHL | Pela caixa 4 (janela fechada usa modelo) |
| Aviso de compra não concluída (Braip) | Pelo GHL | Pela caixa 4 |
| Rastreio da Braip | Só punha etiqueta no GHL | Envia o rastreio pela caixa 4 (falta cadastrar o postback) |
| Venda aprovada | Etiqueta e Ganho no GHL | Continua no GHL e **também** atualiza o contato no Chatwoot com a etiqueta de pago |
| Marcar como lida | No GHL | No Chatwoot |
| Login automático da Cademi | Troca feita no envio pelo GHL | Troca feita no envio pelo Chatwoot |
| Etiquetas | 429 etiquetas no GHL | Copiadas para o Chatwoot. Lead nova herda as etiquetas do GHL |
| Organização do funil | Pipelines do GHL | Pastas: fluxo → Valores enviados → Link de pagamento → Pagamento efetuado |
| Leads em andamento | | 188 importadas em 14/12 e 561 em 15/12, com o histórico em nota privada |
| Conta do WhatsApp | Paga pela carteira do GHL (acabava o saldo) | Conta nova em real, com o seu cartão |

**Ainda não migrado (segue desligado)**

| Função | Situação |
|---|---|
| Aba "Sem resposta" da dash e Reativação (2º disparo) | Só existem na versão GHL |
| Reenvio de cards presos e "Refazer leads que falharam" | Só existem na versão GHL |
| Follow-up do "vou pensar" (30 min) | Só existe na versão GHL |
| Áudios gravados dos fluxos (consulta e explicação) | Faltam subir alguns no Chatwoot |
| Abandono de checkout | Não montado |
| KPIs de funis | Leem o GHL e o banco de vendas, estão desligados |

**O que continua no GHL de propósito**

- Cadastro dos contatos, etiquetas e pipelines (Novo Lead, Conectado, Proposta, Ganho).
- Etiqueta de pago e Ganho quando cai a venda.
- Recuperação diária do Hotwebinar (Lead A e Lead B) e os cards do webinar Tier A.
- Leitura de conversas antigas para a recuperação de leads quentes.

**Pontas soltas da migração**

- Lead nova que chega direto pelo Chatwoot ainda não ganha contato no GHL.
- Trocar para a conta nova do WhatsApp nos fluxos de modelos e de custos da Meta.
- Os temporários de proxy da migração ainda estão ligados, para apagar no fim.
- O ManyChat parou de alimentar a fila do 23h. A reposição pelas vendas cobre.

### Atenção

- **Supabase de vendas:** foi bloqueado em 14/12 por excesso de tráfego (plano grátis). Existe um contorno ligado (consulta direta ao banco). O upgrade ou a troca ficou para decidir. **A conferir** se já foi resolvido, porque os KPIs continuam desligados.
- **Black R$ 497:** encerrada no robô em 15/12. A página da oferta e o checkout continuam no ar.

---

## 3. Ferramentas e contas

| Ferramenta | Para que serve | Observações |
|---|---|---|
| **n8n** (Railway) | Onde rodam todos os robôs e automações | Endereço main-production-86e3.up.railway.app. Conta de trabalho: comercial@. Banco Postgres também no Railway |
| **Chatwoot comercial** (Railway, final 2a48, conta 4) | Caixa de entrada do WhatsApp comercial desde 15/12 | Só a caixa 4 é nossa |
| **Chatwoot do suporte** (Railway, final a21c, conta 1) | Suporte, Acompanhamento 90D e chat do site | **Nunca misturar com o comercial** |
| **GHL (GoHighLevel)** | Contatos, etiquetas, pipelines e automações antigas | Desde 15/12 não envia mais as respostas do comercial. Limite de 200 mil chamadas por dia na subconta |
| **Meta (WhatsApp oficial)** | Contas do WhatsApp, modelos de mensagem, cobrança | Conta nova do comercial em real, com 4 números e 62 modelos aprovados |
| **API do Claude** (Anthropic) | Inteligência dos robôs | 3 chaves separadas: comercial, suporte (Suporte + Direct) e 90D. Modelo em produção: Sonnet |
| **OpenAI** | Transcreve áudio e descreve imagem das leads | Custo aparece separado na dash |
| **Redis** | Memória rápida dos robôs (travas, histórico do 90D, conversas do Instagram, links de login) | |
| **Tabelas do n8n** | Fila do disparo 23h, cards da dash, custos da API, respostas das leads | Limite subiu para 1 GB em 07/12 |
| **Supabase** (vendas) | Banco com todas as vendas (Braip, Assiny, Hotmart) | Plano grátis, bloqueado em 14/12 |
| **Vercel** | Hospeda a dash de aprovação (/fluxo) e a dash de KPI | Publica sozinha a cada envio para o GitHub |
| **Lovable** | Dash de vendas (verde-dash-tracker) | Recebe cada venda do n8n |
| **Google Sheets** | Planilha de vendas do comercial (uma aba por mês), planilha de pacientes do 90D | |
| **Cademi** | Área de membros | Fornece o link de login automático |
| **ManyChat** | Instagram (Direct) e a etiqueta de entrega de acesso do front | Parou de alimentar a fila do 23h em 13/12 |
| **Braip** | Checkout de Thermo Dose e Dose Vida | |
| **Hotmart** | Checkout do acompanhamento (90 e 30 dias), Super Combo, Ritual, produtos do front | |
| **Assiny** | Checkout da consulta individual | |
| **Hotwebinar** | Webinars (aulas ao vivo) | Manda quem viu e quem clicou na oferta |
| **Computador do Giovanni** | Transcrição local de áudio (Whisper) e varredura | 2 tarefas do Windows ativas: DoseSaudavel-Audios e DoseSaudavel-VarreBlack. Só rodam com o PC ligado |

---

## 4. Números de WhatsApp e caixas

### Chatwoot comercial (final 2a48, conta 4)

| Caixa | Número | Uso |
|---|---|---|
| **4 · Comercial BM04** | **31 95349-1891** | **Número comercial. É a única caixa nossa** |
| 1 | 31 95347-1404 | Outros fluxos (não é nossa) |
| 2 · BM08 | 31 95348-6282 | Já foi usada no disparo 23h, parada desde 11/12 |
| 3 · DV-02 | 31 95348-6309 | Já foi usada no disparo 23h (limite de 250 por dia) |
| 5 · BM09 | 31 93621-0015 | Testada em 09/12, fora de uso |
| 9 | 11 4858-9733 | Não é nossa |

### Chatwoot do suporte (final a21c, conta 1)

| Caixa | Número | Uso |
|---|---|---|
| 8 | 31 95349-2592 | Acompanhamento 90D e botão "Vim da plataforma" da Cademi. Teve erro de pagamento na Meta em 11/12 e 14/12 |
| 9 | 31 93621-0094 | Não manda modelo (limite de spam) |
| 10 · BM07 | 31 95347-1404 | **Número certo para disparos e avisos do suporte** |
| 4, 6, 7 | Chat do site | Widgets "Dose Saudável!", "dose saudavel 2" e "Júlia" |

**Regras:**

- Sempre confirmar qual conta do WhatsApp antes de subir modelo. São várias contas paralelas, nenhuma é "antiga".
- Nome de modelo novo começa sempre com `gio_`, em minúsculo.
- Antes de qualquer disparo em massa: conferir que o modelo é **utility** e está **aprovado**.

---

## 5. Os robôs

### 5.1 Robô comercial ("Robô de propostas")

**O que faz:** lê a conversa da lead, descobre em qual fluxo ela está, escreve a próxima mensagem seguindo o roteiro e envia.

- **Onde responde:** caixa 4 do Chatwoot (desde 15/12). Antes, pelo GHL.
- **Inteligência:** API do Claude, modelo Sonnet. Custo médio em torno de 1 centavo de dólar por resposta.
- **De onde vêm as regras:** 3 blocos.
  1. Regras gerais (`robo-api/regras-gerais.md`).
  2. Roteiro do fluxo (arquivo `SKILL.md` de cada fluxo, na pasta `.claude/skills/`).
  3. Regras novas (`robo-api/regras-novas.md`). Toda regra nova entra aqui e é juntada às outras uma vez por semana.
- **Como escolhe o fluxo:** pela etiqueta da lead. Ordem de prioridade: recuperação → consulta → super combo → disparo pós-webinar → front 23h → fluxo novo.
- **O que sai sozinho:** praticamente tudo, até o link de pagamento, em todos os fluxos (front 23h, webinar, super combo, fluxo novo e consulta).
- **O que fica na dash para você aprovar:** objeção difícil, reembolso, cancelamento, reclamação, lead irritada, gestação ou doença grave, áudio que não deu para ler, link que não está na lista oficial.

**Comportamentos importantes:**

- Espera cerca de 45 segundos depois da última mensagem dela, para juntar mensagens picadas numa resposta só.
- **Não responde das 23h40 às 8h.** Às 8h responde tudo o que chegou de madrugada.
- Áudio e imagem da lead viram texto (OpenAI) antes de o robô ler.
- "Obrigada", "pode deixar" e respostas automáticas não gastam API.
- Se a lead diz uma data para pagar, cria o "Lembrete · data".
- Só atende leads atribuídas ao Giovanni.
- Lead com etiqueta `atendimento-manual` ou `nao-mostrar-dash`: o robô não toca.
- Quando a equipe responde à mão, a lead ganha `atendimento-manual` e o robô para até você pedir para reativar.
- Quando acaba o crédito da API: pausa 5 minutos e manda aviso no seu WhatsApp.
- Marca a conversa como lida quando responde ou quando decide não responder.

**Peças que trabalham junto com o robô (Chatwoot):**

| Peça | O que faz |
|---|---|
| Eventos do Chatwoot | Recebe cada mensagem nova, avisa o robô, copia as etiquetas do GHL para a conversa nova e move etapas |
| Conversa (robô) | Entrega a conversa da lead no formato que o robô entende |
| Envia (robô/dash) | Manda a mensagem. Não repete texto igual enviado nos últimos 30 minutos. Troca login e senha pelo link de login automático. Marca como lida |
| Lead respondeu (aviso instantâneo) | Fila das respostas esperando o robô |
| Anexos das leads (OpenAI) | Transcreve áudio e descreve imagem |

### 5.2 Robô do Suporte Geral

- **Onde:** Chatwoot do suporte (a21c), WhatsApp e chat do site.
- **O que faz:** atende todos os produtos (Ritual dos Chás, Dieta Hormonal, Super Combo, Manipulados, Top 10 Suplementos, Libido, Thermo Dose, Dose Vida, acompanhamento).
- **Base:** um agente por assunto, na pasta `suporte/agentes/` (regras gerais, triagem, acesso e reembolso, um por produto, acompanhamento, venda pós-suporte, plano personalizado).
- **Princípios:**
  - Fala como a Marina, em primeira pessoa. Nunca cita "equipe".
  - Resolve de uma vez só, com resposta completa.
  - Acesso: manda o **link de login automático**. Sem link, pede só o e-mail. Nunca manda senha 123456.
  - Reembolso: primeiro pergunta se conseguiu acessar. Se não, reenvia o acesso. Se acessou, pergunta o motivo uma vez e tenta resolver. Se insistir, manda o formulário. **Nunca oferece reembolso por conta própria.**
  - Quando não resolve: atribui a conversa à Marina em silêncio, com a etiqueta `aguardando-humano`. A etiqueta `aguardando-atendimento` é só da madrugada.
  - Venda depois do suporte: só no **dia seguinte**, dentro da janela de 24 horas, com a mesma oferta do comercial.
- **Apoio:** "Suporte, retomar atendimento às 8h" responde de manhã quem escreveu de madrugada. "Venda pós-suporte, abertura" inicia a conversa de venda.

### 5.3 Robô do Acompanhamento 90 dias (90D)

- **Onde:** Chatwoot do suporte, caixa 8.
- **O que faz:** acompanha as pacientes que compraram o acompanhamento de 90 dias. Boas-vindas, fichas, dúvidas do dia a dia.
- **Memória:** histórico e fase da paciente ficam no Redis. Regra sua: histórico de conversa nunca fica no Google Sheets.
- **Peças junto:**
  - Hotmart, compra aprovada → entrega do acompanhamento (3 fluxos: link do comercial, produto da Black, pendentes e reembolsos).
  - Sequência do disparo do acompanhamento (mensagens de entrada).
  - Fichas do acompanhamento (recebe o preenchimento).
  - Liberar planejamento só com as 4 fichas preenchidas.
  - Planilha de pacientes (só R$ 397).
- **Regras:** compradoras da Black ficam no manual com a Marina, fora do disparo e das fichas do 90D. O R$ 127 recebe o mesmo tratamento do R$ 397 "por enquanto" (desde 15/12).

### 5.4 Robô do Direct do Instagram

- **Onde:** Instagram, pelo ManyChat.
- **O que faz:** suporte no Direct e venda do **Ritual dos Chás por R$ 37**.
- **Regras:**
  - Nunca fala nome de produto. Fala "protocolo".
  - Resposta a story é leve.
  - "Paguei e não recebi": acesso na hora, com link de login automático. Só manda o link se o e-mail e o WhatsApp informados forem da mesma compra.
  - Só passa para o comercial quem quer **consulta**, nunca por preço ou produto.
  - Cumprimenta só na primeira resposta.
  - Mensagens da madrugada saem às 8h.

### 5.5 Instagram Consulta (robô antigo)

Desligado em 08/12 a seu pedido. Levava a lead do Direct até pedir o WhatsApp e passava para o comercial. Antes de religar, corrigir o defeito de resposta cortada.

### 5.6 Proteções dos robôs

| Proteção | O que faz | Situação |
|---|---|---|
| Vigia do comercial no Chatwoot | A cada 5 min, das 8h30 às 21h40, acha lead da caixa 4 há mais de 10 min sem resposta e manda o robô responder. Caso difícil fica na dash | Ligado |
| Repescagem de avisos perdidos | De 2 em 2 min chama o robô de novo para aviso que não foi processado (máximo 2 vezes) | Ligado |
| Vigia do suporte (a21c) | Acha conversa sem resposta no suporte | Ligado |
| Vigia "resposta obrigatória em 10 min" | WhatsApp e Instagram do suporte | Ligado |
| Vigia de crédito da API | A cada 15 min testa as chaves do suporte e do 90D. Sem crédito, avisa no seu WhatsApp | Ligado |
| Guardião das leads | Fazia tudo isso no GHL (a cada 3 min) | Desligado |

---

## 6. Fluxos de venda do comercial

### 6.1 Front 23h (pós-compra) · o principal

**Quem entra:** quem comprou um produto de entrada (Ritual dos Chás, Combo da Dieta Hormonal e outros).

**Como funciona:**

1. A compradora entra na fila. Hoje a fila é reposta de hora em hora pelas vendas, porque o ManyChat parou.
2. **23 horas depois**, só entre 7h e 22h, recebe o modelo perguntando se conseguiu acessar o material.
3. Respondeu: o robô assume.

**Quem é pulada no disparo:**

- Participou do webinar de compradoras, de vendas ou do Super Combo.
- Já comprou qualquer produto com "acompanhamento" nos últimos 120 dias.
- Dona de casa ou desempregada, segundo a ficha de anamnese.
- Já está conversando em outro fluxo nas últimas 24 horas.
- Já tem conversa na caixa 4.

**Prioridade:** quem marcou "tenho interesse" na ficha e as compras mais recentes saem primeiro.

**Roteiro do robô:** só vende o **acompanhamento de 90 dias**. Nunca Thermo nem Dose Vida.

1. "Conseguiu acessar?" Se não: correria do dia a dia ou não achou o acesso? Se não achou, manda o login.
2. Sintomas e fase ("Quero te conhecer um pouquinho melhor…").
3. Pergunta de auto-persuasão ("daqui 2 ou 3 meses, como você se vê…"). Em teste: metade recebe a pergunta de Implicação ("o que isso já te impediu de fazer?").
4. Explicação do acompanhamento, em blocos curtos.
5. Interesse → oferta de R$ 397, com a parcela primeiro.
6. Objeção de valor → ponte "caminho mais acessível", sem preço → ela responde → R$ 127.
7. Link só depois do sim.

### 6.2 Fluxo novo Thermo Dose / Dose Vida (área de membros)

**Quem entra:** quem clica na área de membros e manda "quero garantir o meu ThermoDose", "do que é composto o ThermoDose?", "acelerar meu processo de emagrecimento" ou "quero garantir o meu Dose Vida". A etiqueta `fluxo-novo-td` ou `fluxo-novo-dv` entra sozinha (hoje por regra de automação do Chatwoot).

**Roteiro:**

1. Dor (o que gerou o interesse).
2. Explicação da composição. **Nunca dar preço sem explicar antes.**
3. "É prioridade?"
4. Oferta em 4 mensagens:
   - ponte com as dores dela;
   - combo de 6 meses ("somente 3 combos", R$ 500 de desconto);
   - combo de 3 meses ("somente 4 combos", R$ 200 de desconto);
   - presente (acompanhamento de 90 dias) + "qual dos dois, Pix ou cartão?".
5. Objeção → ponte → kit de 1 mês (R$ 197), só como último recurso.
6. Link depois da escolha.

**Observações:**

- Os áudios gravados não podem ser alterados. Ainda faltam subir alguns no Chatwoot.
- Lead de outro país (sem +55): não oferecer Thermo nem Dose Vida, só o acompanhamento, no idioma dela.
- Venda aprovada: parabéns automático + "o rastreio vai por aqui". O envio do rastreio em si ainda é manual.

### 6.3 Consulta individual (high ticket)

**Quem entra:** "vindo da área de membros… consulta individual", "Vim da PLATAFORMA… CONSULTA ON-LINE", ou lead do Instagram que pediu consulta. Etiquetas `acomp indiv` e `doisindividual`.

**Roteiro:** sintomas → incômodo → fase e prioridade → explicação ("não vai ser nada engessado") → oferta escrita.

**Oferta:** acompanhamento individual completo (40 dias, com consulta por vídeo, a Marina pode pedir exames). De R$ 1.997 por **R$ 1.497**, "somente 2 vagas na agenda".

**Degraus:** 1.497 → um desconto para 1.297 → ponte → acompanhamento de 90 dias R$ 397. Para quem não tem dinheiro, nunca usar o degrau de R$ 997.

**Depois da venda:** etiqueta `pago-consulta`, Ganho na pipeline, boas-vindas pedindo os dados para a agenda, e a lead passa para atendimento manual com você. Funcionou na primeira venda real em 10/12.

### 6.4 Pós-webinar (Dose Vida / Thermo Dose)

**Quem entra:** quem viu a oferta na aula ao vivo e não comprou. Etiquetas `disparo-webnar-dv` e `disparo-webnar-td`. É um fluxo **separado** do fluxo novo.

**Roteiro:** disparo ("gostou da aula?") → "conseguiu garantir?" → "investimento ou dúvida?" → oferta do kit de 3 meses por R$ 397 em 2 blocos → link.

**Tier A:** quem clicou no botão de compra e não finalizou recebe um disparo próprio ("o que te impediu?"). Os cards são criados às 21h35 e 21h50.

### 6.5 Super Combo (recuperação do webinar)

**Quem entra:** viu o webinar do Super Combo (R$ 297) e não comprou. Etiquetas `recuperacao-web-supercombo` e `disparo-web-supercombo`.

**Roteiro:** "conseguiu garantir?" → "investimento ou dúvida?" → exceção "condição que eu não fiz ao vivo" → R$ 100 de desconto: **R$ 197** → link. Recusou: acompanhamento de 30 dias por R$ 147.

O fluxo "Hotwebinar, Recuperação" cruza todo dia às 21h35 quem clicou e não comprou (Lead A) e quem só viu a oferta (Lead B) e cria as oportunidades no GHL.

### 6.6 Recuperação de leads quentes

Você pede no Claude Code um período e um critério. Eu puxo as conversas, escrevo as copys e coloco na aba Recuperação da dash, sem gastar API. Quem responde depois recebe a próxima copy pelo robô. Etiqueta `recuperacao-dash`.

### 6.7 Black da Live · ENCERRADA

Oferta de R$ 497 da live de 26/11. Encerrada em 15/12. Quem pedir a Black recebe só o acompanhamento de 90 dias por R$ 397. Resultado do disparo de 27/11: 1.703 enviadas, 259 respostas, 14 vendas.

### 6.8 O que acontece depois que o preço é enviado

| Momento | O que acontece |
|---|---|
| Preço enviado | Etiqueta de valores, a lead vai para a pasta "Valores enviados" |
| 1 hora sem resposta depois do preço | Follow-up "viu o preço e sumiu" (versão Chatwoot, travada no dia 15/12) |
| Link enviado | Etiqueta `link-pagamento`, pasta "Link de pagamento", aviso no seu WhatsApp |
| 1 hora depois do link | Lembrete em um bloco só, pulando quem disse que paga mais tarde |
| 9h e 19h | Novos lembretes de link |
| A cada 10 min | Reconhece quem pagou (por telefone ou nome) e troca a etiqueta para pago |
| Pix da Braip há 1 hora sem pagar, recusa ou cancelamento | Aviso direto sobre a compra não concluída |
| Disse "pago dia X" | Lembrete na véspera e no dia (religado em 15/12) |
| Pagou | Boas-vindas na hora, etiqueta de pago, Ganho no GHL, dash e planilha |

---

## 7. Produtos, preços e links

| Produto | Preço | Parcelado | Plataforma | Observação |
|---|---|---|---|---|
| Acompanhamento de 90 dias | R$ 397 | 12x de R$ 43,51 | Hotmart | Dieta 100% personalizada. Não pede exames |
| Acompanhamento de 90 dias (caminho mais acessível) | R$ 127 | 12x de R$ 13,92 | Hotmart | **Sem** dieta personalizada |
| Acompanhamento de 30 dias | R$ 147 | 12x de R$ 14,76 | Hotmart | Downsell final |
| Consulta individual (40 dias) | R$ 1.497 | 12x de R$ 154,82 | Assiny | Pode pedir exames |
| Consulta com desconto | R$ 1.297 | 12x de R$ 134,14 | Assiny | Um degrau só |
| Consulta, desconto especial | R$ 997 | 12x de R$ 103,11 | Assiny | Não usar para quem não tem dinheiro |
| Thermo Dose ou Dose Vida, 6 meses | R$ 697 | 12x de R$ 72,09 | Braip | Âncora da oferta |
| Thermo Dose ou Dose Vida, 3 meses | R$ 397 | 12x de R$ 41,06 | Braip | "Menos de R$ 42 por mês" |
| Thermo Dose ou Dose Vida, 1 mês | R$ 197 | 12x de R$ 20,47 | Braip | Só como downsell |
| Super Combo da Menopausa | R$ 197 (de 297) | 12x de R$ 19,78 | Hotmart | Recuperação do webinar |
| Ritual dos Chás (Instagram) | R$ 37 | 12x de R$ 4,06 | Hotmart | Vendido pelo robô do Direct |
| Black da Live | R$ 497 | | Hotmart | **Encerrada em 15/12** |

**Como tomar:** Dose Vida, 2 cápsulas depois do café da manhã. Thermo Dose, 2 cápsulas 1 hora antes do almoço. Cada frasco tem 60 cápsulas e dura 1 mês.

**Regras dos links:**

- **Nunca mexer nas UTMs.** Copiar o link inteiro, sem encurtar. As UTMs alimentam a dash e a planilha.
- Os links completos estão nos roteiros (`.claude/skills/`) e em `robo-api/regras-gerais.md`.
- Link do comercial: `utm_source=comercial`, `src=gio`. Link do suporte: `utm_source=suporte`. Link do webinar: `utm_term=webnar`.
- Oferta nova na Hotmart precisa ser incluída no mapa do fluxo de vendas, senão a venda não aparece na dash, na planilha nem no GHL.
- Link novo precisa entrar na lista de links oficiais do robô, senão o card fica preso na dash.

---

## 8. Automações de apoio (o que cada uma faz)

Os códigos entre parênteses são os identificadores dos fluxos no n8n.

### 8.1 Comercial no Chatwoot (núcleo atual)

| Fluxo | O que faz |
|---|---|
| Robô de propostas (MXADyPmvdQkSEWgj) | O robô comercial |
| Chatwoot, eventos (oJERcuCmZezamiGI) | Porta de entrada das mensagens da caixa 4 |
| Chatwoot, conversa (VpdoA3a1a4kyyot8) | Lê a conversa para o robô |
| Chatwoot, envia (W5qsk4VsjYZmfw7T) | Envia as mensagens do robô e da dash |
| Chatwoot, envia modelo (GBXJhJnNJ4oRs4kH) | Envia o modelo do disparo 23h |
| Chatwoot interno (rgrs7DLtUBDjUwSh) | Peça interna, só fala com a caixa 4 |
| Compra, envia pelo Chatwoot (F0Oef6jDZfNUgmZs) | Envia boas-vindas e avisos de compra |
| Lead respondeu (v2lkP9KTgotbLCos) | Fila das respostas |
| Anexos das leads, OpenAI (4eT1esLskvmQuQ23) | Áudio e imagem viram texto |
| Vigia do comercial no Chatwoot (jGa9jqkWBhYOVwMQ) | Lead esperando mais de 10 min |
| Repescagem (3fjmJvg1KzgaDsW8) | Avisos que o robô não processou |
| Marca como lida (NUVb5Z6eC682kgaS) | Marca a conversa como lida ao pular ou tratar |

### 8.2 Disparo 23h

| Fluxo | O que faz |
|---|---|
| Disparo 23h, front (BGU2Q7Zb68G2oSvm) | Fila, filtros e disparo a cada 5 min |
| Guarda do modelo (ZbFpB0VmRbh2RDep) | Confere utility e aprovado antes de cada rodada |
| Fila 23h, reposição pelas vendas (hqIvUumBkb0BHxl3) | Repõe a fila de hora em hora |
| Ficha de anamnese, filtro (TdLFIOV4dQKEcsyU) | Recebe a ficha e marca ocupação e interesse |
| Webinar de compradoras, participação (AOgmHRR34AQmlyBg) | Registra quem entrou no webinar de compradoras |
| Atualiza etapas (mm3K9XFAN2pdHvNS) | No GHL: Proposta enviada e Ganho |
| Chatwoot, Ganho (qzrfTkRzxK6QhJyA) | Ganho pela tabela de vendas |
| Chatwoot, etiqueta pago-acomp90 (Vw5A0mDYf0mJJGA6) | Etiqueta quem comprou o acompanhamento |
| Pente fino (PPH01wg7XwuqhtE1) | Usado pelo comando /pente23h |
| Lote manual e Tirar da pipeline | Ferramentas manuais |
| Em conexão → Conectado (eIRab5R1qe6U4QRc) | Move a etapa no GHL quando a lead responde |

### 8.3 Depois do preço e do link

| Fluxo | O que faz |
|---|---|
| Valores enviados, etiqueta (uWnhJEtjMFs2cFPU) | Etiqueta todo preço enviado |
| Link de pagamento, etiqueta e aviso (Z3IXI52rmVNAFlAb) | Etiqueta, pasta e aviso no seu WhatsApp |
| Lembrete de link e pagamento efetuado (jjKPUM4ffgipjCpO) | Lembretes e reconhecimento de quem pagou |
| Follow-up viu o preço e sumiu, Chatwoot (U32ExWdrVPXx5msI) | 1 hora depois do preço, 1 vez por lead. Travado em 15/12 |
| Braip, aviso de compra não concluída (wFMvfLZV9OIfldzB) | Pix há 1 hora, recusa, cancelada |
| Braip, rastreio pelo Chatwoot (tVYXOTqX3dSkx5Gy) | Manda o rastreio pela caixa 4 |
| Aviso no WhatsApp do Giovanni (cZWtrMMoDcms4XPL) | Só avisa link de pagamento enviado |

### 8.4 Vendas

| Fluxo | O que faz |
|---|---|
| **Vendas, Braip + Assiny + Hotmart (gwH8dRe0pQIG2jqd)** | Recebe cada compra aprovada, padroniza, marca "meu link", grava no banco, manda para a dash de vendas, lança na planilha, põe etiqueta de pago e Ganho no GHL, chama boas-vindas |
| Venda → Chatwoot (IeLKnhVkhFc0aGNT) | Atualiza o contato com valor sem juros e etiqueta de pago |
| Boas-vindas na hora do pagamento (2CIWxXB2ggbmfItW) | Mensagem de boas-vindas por produto |
| Vendas do dia, leitura (OcO7TJ0hjt85RzY8) | Consulta rápida das vendas do comercial |
| Vendas, consulta direta (wgEBM97va8p9H75a) | Contorno do bloqueio do Supabase |

Regras do fluxo de vendas: só compra aprovada. Valor sempre sem juros. No GHL nunca cria contato nem oportunidade, só atualiza quem já existe. A planilha tem uma aba por mês: **criar a aba "Janeiro" antes de 01/01**.

### 8.5 Suporte e 90D (Chatwoot a21c)

| Fluxo | O que faz |
|---|---|
| Suporte Geral (cQck7OLI3zRTt7T4) | Robô do suporte |
| Acompanhamento 90 dias (Jyae13Xd5OMVfR8u) | Robô do 90D |
| Direct do Instagram (MCjxy4MwNAOPgib5) | Robô do Direct |
| Hotmart, compra aprovada → 90D (1NfMprkhBwPWiuQd, kpk6WVGaZILBIqz4) | Entrega automática do acompanhamento |
| Hotmart, pendentes e reembolsos (fisLI8xbH37oGtAh) | Trata pendências e reembolsos |
| Sequência do disparo do 90D (FkuFHpfO65YuQQyq) | Mensagens de entrada |
| Fichas, receber preenchimento (Ya3OZZ15JUtz9WmU) | Recebe as fichas |
| Liberar planejamento (mKCqrVhrHtHXarEX) | Só com as 4 fichas |
| Planilha de pacientes (9IT8FguxGla2LxvK) | Cadastro das pacientes de R$ 397 |
| Venda pós-suporte (4AiIHEq48vE9vEaM) | Abre a conversa de venda |
| Suporte, retomar às 8h (9Azdb0OVfU0Nzo4U) | Madrugada |
| Instagram, cards da madrugada (oeI5MHzaaf6BKXyw) | Saem às 8h |
| Instagram, memória das conversas (AGKBe1wQQuuK4n98) | Guarda as conversas do Instagram no Redis |
| Vigias (jnKiZCvOKHoRqoqn, Lq45sFGQDlYyRz82, 82dkkqO0aQVO8PdC) | Sem resposta e crédito da API |

### 8.6 Login automático da Cademi

| Fluxo | O que faz |
|---|---|
| Guardar login automático (8XS0oygtRSYmE7TU) | Recebe da Cademi o link de login de cada aluna e guarda por 1 ano |
| Link de login central (If4UR9nQBoxiEDwd) | Acha o link de uma aluna. 3 modos: WhatsApp (telefone confere), Instagram (e-mail e telefone da mesma compra), chat do site (e-mail com compra) |
| Busca login, comercial (kSbHx7aCA75JKHZr) | Versão usada pelo comercial |
| Reenviar acesso (6bG7YsaGrpbbfYTO) | Sub-fluxo do suporte |

Sempre que uma mensagem levaria login e senha, o envio troca pelo link direto: "preparei um acesso direto pra você, é só tocar no link…". Regra: não forjar links e não criar conta na Cademi pelos robôs.

### 8.7 Dash e limpeza

| Fluxo | O que faz |
|---|---|
| Painel de aprovação (EjyK8f9LAYVPVp7v) | Dados, gravação e ações da dash /fluxo. É o único que põe a etiqueta `atendimento-manual` |
| Fluxo novo, leads e envio (FIybvLFAKzZ8tIEf) | Leitura de leads e envio pelo GHL |
| Dash, limpa cards já respondidos (a2pCCltujZnpW9Y1) | A cada 5 min |
| Limpeza diária da dash (sFILiTzDNVKAjmMe) | Apaga cards com mais de 3 dias, às 3h |
| Cota diária do GHL (zAwbJJTzSsmoloUc) | Mostra na dash quanto do limite foi usado |

### 8.8 KPIs

| Fluxo | O que faz | Situação |
|---|---|---|
| KPI Funis, robô (o0ytCuzayCsfQrMo) | Registra eventos dos funis de 2 em 2 horas | Ligado |
| KPI Consulta, robô (FXTsKAcTbcVhzpSA) | Idem, para a consulta | Ligado |
| KPI Funis e KPI Consulta, dados | Entregam os números para a dash | **Desligados** |
| KPI Mensagens e KPI Meta | Conversas e custos oficiais do WhatsApp | Ligados |
| Aquece o cache da dash (MJJ5awskPRuTfJzw) | Deixa a dash rápida | Ligado |

### 8.9 GHL (legado, ainda ligados)

Marca como lida quando a última mensagem é nossa, Hotwebinar Recuperação, Black da Live (atualiza etapas), Webinar Tier A, Modelos do WhatsApp, leitura de conversas para leads quentes. Seguem ligados, mas o envio de respostas pelo GHL parou.

---

## 9. Painéis e relatórios

### Dash de aprovação (/fluxo)

- **Endereço:** rota /fluxo da dash comercial na Vercel (com senha).
- **O que mostra:** os cards que o robô escreveu e que precisam de aprovação. Abas por fluxo: Front 23h, Fluxo novo, Webinar, Consulta, Super Combo, Recuperação, Reativação.
- **O que dá para fazer:** aprovar e enviar, editar o texto, pular (marca como lida), refazer, pedir ajuste.
- **Extras:** vendas do dia, custo da API, lucro líquido do dia, filtro por período, som quando chega card novo, fila ordenada por quem espera há mais tempo, aviso de crédito da API.
- **Proteção:** se chegou mensagem nova depois do card, ela avisa antes de enviar.

### Dash de KPI

- **Endereço:** dash comercial na Vercel
- **O que mostra:** funis (Consulta, Dose Vida, Thermo, Super Combo, Webinar, Fluxo novo, Front 23h, Acompanhamento 90 dias, Black) e os custos do WhatsApp e das APIs.
- **Regra:** as vendas da dash de KPI vêm da **planilha de vendas**.
- **Hoje:** os dados de funis estão desligados por causa do Supabase.

### Dash de vendas (Lovable)

Recebe cada venda do "meu link" na hora, com produto e variação. Tem o card "Suporte" para as vendas feitas pelo suporte.

### Planilha de vendas

"[COMERCIAL] Acompanhamento de Vendas", uma aba por mês. É a referência para "vendas de hoje", que significa **só o atendimento comercial**, nunca front nem upsell.

### Estudo do perfil das compradoras (09/12)

Pasta `perfil-compradoras/`, com PDF. Principais achados em 373 vendas:

- Idade entre 45 e 55 anos. Dor principal: peso e barriga.
- 68% compram em até 1 dia do primeiro contato. 79% em até 1 dia depois de ver o preço.
- Objeção principal: dinheiro.
- A consulta é 15% das vendas e 37% do faturamento.
- 44% das vendas acontecem entre o dia 26 e o dia 5.
- Existe uma pontuação de lead (lead score) pronta, ainda **não ligada** no robô nem na dash.

---

## 10. Etiquetas, pastas e pipelines

### Pastas da caixa Comercial BM04 (ordem do funil)

1. **Comercial · Thermo/DV**, **Comercial · Consulta**, **Comercial · Front 23h**: quem ainda não viu preço.
2. **Comercial · Valores enviados**
3. **Comercial · Link de pagamento**
4. **Comercial · Pagamento efetuado**

As conversas não lidas ficam no topo da própria caixa. Não criar pasta nem etiqueta de "aguardando".

### Etiquetas principais

| Etiqueta | Significado |
|---|---|
| `disparo-23h-front`, `front23h-chatwoot` | Recebeu o disparo 23h |
| `fluxo-novo-td`, `fluxo-novo-dv` | Fluxo novo Thermo ou Dose Vida |
| `acomp indiv` / `acomp-indiv`, `doisindividual` | Consulta individual |
| `disparo-webnar-dv`, `disparo-webnar-td` | Pós-webinar |
| `recuperacao-web-supercombo`, `disparo-web-supercombo` | Super Combo |
| `recuperacao-dash` | Recuperação de leads quentes |
| `valores-fluxo-novo`, `valores-enviados` | Já viu preço. **Nunca tirar** `valores-fluxo-novo` |
| `link-pagamento` | Recebeu link |
| `pago-acomp90`, `pago-consulta`, `pago-thermodose-…`, `pago supercombo` | Comprou |
| `atendimento-manual` | Equipe assumiu, robô parado. Tirar só com seu OK |
| `nao-mostrar-dash` | Encerrada, não aparece na dash |
| `aguardando-humano` (suporte) | Conversa atribuída à Marina |
| `acompanhamento-90-dias` (suporte) | Já comprou. Nunca recebe oferta pelo comercial |

As 429 etiquetas do GHL foram copiadas para o Chatwoot em 14/12.

### Pipelines no GHL

| Pipeline | Etapas |
|---|---|
| Teste de funil · 23 horas | Novo Lead → Em conexão → Conectado → Proposta enviada → Ganho |
| Front 23h · Chatwoot | As mesmas etapas |
| Consulta Individual | Novo Lead → … → Ganho |
| Webnar · Dose Saudável | Leads do webinar |
| Recuperação web supercombo | Novo Lead A, Novo Lead B, Ganho |
| Atendimento Giovanni | Conversa iniciada → ofertas → link → Pagamento Realizado |
| Black da Live | Encerrada |

---

## 11. Regras de atendimento

Estas regras foram definidas por você ao longo do projeto e estão dentro dos robôs.

### Formato das mensagens

- Mensagens curtas, em blocos de até cerca de 350 caracteres. Nunca um blocão.
- Negrito com asterisco simples.
- Vírgula ou ponto no lugar de dois-pontos. Sem traços. Sem seta no começo das linhas.
- Sem "Ahh sim", "Imagina", "Ótima pergunta". "Me conta" no máximo uma vez.
- Cumprimenta só na primeira resposta.
- Em primeira pessoa: "agendei", "mandei", "conferi".
- Nunca citar médico ou cardiologista. Nunca citar idade ("depois dos 40").
- Tudo em português.

### Ordem da conversa

1. Acolher antes de ofertar, e perguntar "posso te mostrar?".
2. Dor → causa → solução → produto → oferta.
3. Nunca dar preço sem explicar antes.
4. Antes da oferta, lembrar as dores dela e que "quanto mais adia, mais a saúde fica prejudicada".

### Oferta e preço

- Parcelado primeiro: "em até 12x de R$ X no cartão de crédito", depois o à vista.
- Pagamento só à vista ou no cartão. Sem boleto. Nunca metade no Pix e o resto depois.
- Tom de quem decide: "eu vou liberar uma exceção pra você".
- Frete: "fica por minha conta, de presente pra você!".
- O R$ 127 não tem dieta personalizada.
- No lugar de "Black": "condição especial e única".

### Objeções

- "Sem dinheiro" ou "depois": lembrar as dores, não abrir porta para depois, fazer a ponte "caminho mais acessível" sem preço, esperar, e só então o downsell.
- Objeção de preço: o custo de conviver com os sintomas já é maior que o de cuidar.
- Não consegue de jeito nenhum: reservar a vaga e perguntar quando fica melhor. A data vira lembrete.
- Recusou com motivo forte depois do downsell: encerrar com carinho, sem subir mais.
- Problema de saúde: mostrar que o acompanhamento é essencial e que a alimentação ajuda.
- **Não forçar a venda.** Fechamento uma vez só. Dúvida depois do preço, só responder. "Vou falar com meu marido", acolher.

### Fechamento

- Abertura personalizada.
- Acompanhamento e consulta: "…darmos início agora mesmo?".
- Thermo e Dose Vida: "Essa condição especial é somente garantindo agora!… garantir agora?".
- Depois de quebrar a objeção: "*Vamos virar essa chave juntas?*". Pix ou cartão só depois do sim.
- A mensagem antes do link nunca fala de Pix ou cartão.
- Ela aceitou o link: mandar na hora, sem pedir OK.

### Lembretes de link

1. "Passando aqui…".
2. Empático, "última vaga disponível".
3. "Fechei as vagas, mas vou abrir uma exceção pra você".

Nenhum envio automático repete lembrete para quem já recebeu outro nas últimas 12 horas.

### Casos especiais

- Acesso ("não consegui entrar", "é golpe", "quero minha receita"): só o link de login automático, sem vender.
- "Só aparece cápsulas": descer a tela.
- "Os chás vão ser enviados?": não, ficam na plataforma, com ingredientes de menos de R$ 5.
- Reembolso ou cancelamento: link do suporte. **Nunca oferecer reembolso.**
- Upsell de R$ 97: explicar que é opcional.
- Parkinson ou câncer em tratamento: sem oferta. Câncer no passado: fluxo normal.
- Thermo Dose na gravidez: sem contraindicação.
- Emagrecimento: "2 a 5 kg por semana, varia de pessoa para pessoa".
- Compradora do acompanhamento de R$ 397: "vou te chamar no contato exclusivo", sem link.
- Quem comprou acompanhamento no front (60 ou 30 dias): não recebe nossa oferta.

---

## 12. Comandos no Claude Code

| Comando | O que faz |
|---|---|
| `/front23h` | Lê as leads do 23h e propõe a próxima ação |
| `/pente23h` | Pente fino do disparo: quem recebeu, respondeu, falhou |
| `/fluxo-novo` | Leads do fluxo novo Thermo e Dose Vida |
| `/webinar` | Leads do pós-webinar |
| `/consulta` | Regras da consulta individual |
| `/supercombo` | Regras do Super Combo |
| `/recuperacao` | Puxa leads quentes de um período para a aba Recuperação |
| `/leads-quentes` | Classifica leads quentes e grava no Google Sheets |
| `/audio` | Transcreve o áudio de uma lead no computador, sem API |
| `/suporte` e `/acompanhamento` | Agentes do suporte e do 90D |
| `/black-live` | Regras da Black (encerrada) |

**Jeito de trabalhar combinado:**

- Você pede "verifique" e eu olho todas as conversas, não só as etiquetas. O cron automático de 5 min foi abandonado.
- Copy pedida no chat sai direto para a lead, sem passar pela dash, depois de conferir que o robô ainda não respondeu.
- Pedido de refazer copy no chat: eu reescrevo aqui, sem gastar API.
- Ao fim de sessão longa, o estado é salvo sozinho em `passagens/`.

---

## 13. Pastas e arquivos do projeto

| Pasta ou arquivo | O que tem |
|---|---|
| `.claude/skills/` | Roteiro de cada fluxo (`SKILL.md`). É a fonte das regras dos fluxos |
| `robo-api/` | Geradores dos fluxos do n8n, regras gerais, regras novas e muitos backups |
| `robo-api/migracao-14-12/` | Tudo da migração para o Chatwoot |
| `fluxo-novo/` | Painel de aprovação e fluxo de leitura e envio |
| `dash-kpi/` | Site da dash (KPI e /fluxo) |
| `suporte/` | Agentes do suporte, bases de conhecimento, migração do Chatwoot a21c. Começar por `suporte/LEIA-ME.md` |
| `passagens/` | Estado de cada chat para continuar em sessão nova |
| `disparo-23h/`, `ficha-23h/`, `reativa-2dia/` | Fontes dos fluxos do 23h |
| `leads-quentes/` | Recuperação, copys e planilhas |
| `audios/`, `audios-fluxo/` | Transcrição local e os áudios gravados dos fluxos |
| `modelos-utility/` | Textos dos modelos do WhatsApp |
| `perfil-compradoras/` | Estudo das compradoras e lead score |
| `paginas-ofertas/` | Páginas de oferta de Dose Vida e Thermo Dose |
| `supabase-migracao/` | Scripts prontos para migrar as tabelas (só com plano Pro) |

**Para continuar um assunto em chat novo:** "continua passagens/migracao-chatwoot-14-12.md" (comercial) ou "continua passagens/suporte-chatwoot-suporte.md" (suporte).

---

## 14. Cuidados técnicos (lições aprendidas)

**Ao publicar o robô comercial**

- O arquivo gerador local está **diferente** do robô que está no ar desde 15/12. Não publicar por ele sem comparar antes, senão desfaz os ajustes da migração.
- Historicamente: publicar sempre com a opção de ligar o agendamento. Sem ela, cerca de 100 leads ficaram sem resposta em 08/12.
- Depois de publicar, conferir se a fila de respostas esvazia, e conferir vigia e repescagem.
- Regra nova entra só em `regras-novas.md`, para não encarecer a API.
- Vale o mesmo para outros fluxos editados ao vivo: o painel de aprovação, o disparo 23h e o guardião têm ajustes que não estão nos arquivos locais.

**Ao enviar mensagens**

- Nunca enviar texto com acento por linha de comando no Git Bash (os acentos quebram). Sempre por arquivo, em UTF-8.
- Antes de reenviar uma mensagem corrigida, contar quantas a lead já recebeu.
- No envio pelo Chatwoot, mandar uma ação por chamada.
- Disparo grande no GHL: lotes de 4 ou 5 com 8 segundos de pausa.
- Chatwoot recusa texto livre em conversa importada. Nesses casos, enviar direto pela Meta e deixar nota privada.

**Limites e quedas**

- Meta: erro 131042 é pagamento, 131048 é limite de spam, 132001 é modelo que não existe naquela conta.
- GHL: 200 mil chamadas por dia por subconta. Quando acaba, o robô não lê conversas.
- n8n: um código que passa do tempo limite derruba os outros. Não varrer centenas de execuções de uma vez.
- Supabase: nunca ler a tabela de vendas inteira, sempre só as colunas necessárias.
- Créditos (API do Claude, carteira do GHL, cartão da Meta): quando acabam, tudo para. Recomendado ligar recarga automática.
- Tarefas do Windows não rodam com o computador dormindo. Para horário fixo, preferir o n8n.

**Segurança**

- Chaves e senhas nunca no chat. Sempre direto na credencial do n8n.
- Os endereços dos webhooks têm um final aleatório que funciona como senha. Não divulgar.

---

## 15. Linha do tempo

| Data | Marco |
|---|---|
| 26/10 | n8n na conta comercial. Fluxo Hotwebinar Recuperação |
| 27/10 | Fluxo de vendas (Braip e Assiny) e dash de vendas |
| 02 a 03/11 | Hotmart no fluxo de vendas, planilha de vendas, leads quentes |
| 05/11 | Dash de KPI na Vercel |
| 06 a 07/11 | Fluxo novo Thermo e Dose Vida, painel de aprovação, primeira venda do fluxo novo |
| 11/11 | Disparo 23h do front no ar. Fluxo pós-webinar |
| 12 a 13/11 | Modelos utility, reativação. **Robô com a API do Claude no ar** |
| 16/11 | Consulta e Recuperação na dash |
| 18 a 20/11 | Front 23h só com acompanhamento. Fluxo Super Combo. Transcrição local de áudio |
| 24 a 25/11 | Envio automático. Front 23h, webinar e super combo 100% automáticos. Instagram Consulta |
| 26 a 27/11 | Black da Live e disparo da Black (14 vendas) |
| 29 a 30/11 | Fluxo novo automático. Guardião das leads. OpenAI para áudio e imagem. Lembrete da data. Economia de API |
| 02 a 04/12 | Chatwoot comercial conectado. Disparo 23h dividido entre GHL e Chatwoot. Consulta 100% automática. Filtro da ficha |
| 05/12 | Entrada automática pela frase. Consulta a R$ 1.497 com degraus. 14 vendas no dia |
| 07/12 | Tabelas do n8n bateram o limite. Tentativa de migrar para o Supabase não deu certo |
| 08 a 09/12 | Agentes do suporte. Robôs do suporte migrados para o nosso n8n. Aviso da Braip. Perfil das compradoras |
| 10/12 | Primeira venda da consulta pelo robô. Venda da consulta automática. Parabéns de Thermo e Dose Vida |
| 11/12 | Login automático da Cademi em todos os robôs. Ritual no Instagram. Follow-up de preço ligado |
| 13/12 | Saldo do GHL acabou. Vigia do comercial respondendo sozinha |
| 14/12 | Número comercial no Chatwoot. Supabase bloqueado. Cache dos robôs do suporte |
| **15/12** | **Conta do WhatsApp migrada para real. Comercial só no Chatwoot (caixa 4). Black encerrada. Entrega do 90D corrigida. Teste da pergunta de Implicação** |

---

## 16. Pendências e limpeza

### Precisam de decisão sua

1. **Lembrete da data prometida foi religado em 15/12.** A conferir se as quatro leads com data combinada durante a pausa estão na lista dele: uma com data em 18/12, duas em 03/01 e uma em 20/02 (nomes fora do repositório).
2. **Follow-up "viu o preço e sumiu"** está travado no dia 15/12. Para rodar nos próximos dias precisa do seu sim.
3. **Supabase de vendas:** upgrade para o plano Pro ou troca. Sem isso os KPIs de funis seguem desligados.
4. **Página e checkout da Black** continuam no ar.
5. **Compras do 90D de 10 a 15/12** não foram reenviadas. Antes, conferir quem já foi atendida.
6. **Reembolso no suporte:** a etiqueta entra no primeiro pedido ou só quando sai o formulário? E os casos de formulário com código inválido.

### Falta fazer

- Guardião, sem resposta e reativação na versão Chatwoot.
- Trocar a conta do WhatsApp nos fluxos de modelos e de custos da Meta.
- Criar contato no GHL para lead nova que chega pelo Chatwoot.
- Subir no Chatwoot os áudios da consulta que faltam.
- Rastreio da Braip: cadastrar o postback e testar.
- Abandono de checkout (Braip e Hotmart).
- ManyChat voltar a alimentar a fila do 23h.
- Ligar o lead score no robô e na dash.
- Regras dos robôs pelo Notion (plano aprovado, esperando você ter Notion).
- Aba "Janeiro" na planilha de vendas, antes de 01/01.
- Comparar os grupos do teste de Implicação em 2 ou 3 dias.

### A conferir na primeira ocorrência real

- Primeira compra real com boas-vindas pelo Chatwoot.
- Primeira venda do Ritual pelo Instagram (dash e notificação).
- Primeira venda de Thermo ou Dose Vida com parabéns automático.
- Primeira compra de R$ 127 entrando na entrega do 90D.
- Se o disparo 23h está pulando quem comprou acompanhamento no front.

### Limpeza do n8n

**Feita em 15/12, com a sua autorização.** Foram desligados e arquivados 116 fluxos que já não serviam para nada (96 estavam ligados):

- os temporários ("TEMP") de sessões antigas;
- os "Envio agendado", "Lembrete agendado" e "Disparo agendado" com data já passada, incluindo os dois disparos da Black. Eles tinham dia e mês fixos, sem ano, e voltariam a disparar na mesma data do ano que vem.

Depois da limpeza a lista do n8n ficou com **116 fluxos: 96 ligados e 20 desligados**. Os 20 desligados são os pausados de propósito (seção 2).

Ficaram 7 temporários que ainda são usados: "TEMP conversas recentes" (um fluxo ligado depende dele), os 3 proxies da migração para o Chatwoot, o proxy do Chatwoot do suporte, "TEMP planilha vendas" e "TEMP tags GHL".

Nada foi apagado. Arquivado dá para restaurar no n8n. A lista completa do que saiu está em `robo-api/limpeza-n8n-15-12.json`.
