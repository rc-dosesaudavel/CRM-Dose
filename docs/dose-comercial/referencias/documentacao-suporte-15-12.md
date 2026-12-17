> Cópia do zip "DOSE SAUDÁVEL - COMERCIAL" recebido em 17/12/2026, sem nomes de clientes. Retrato de 15/12; o que mudou depois está em [06-sincronizacao-17-12.md](../06-sincronizacao-17-12.md).

# Documentação do suporte e das mudanças já feitas

**Dose Saudável · Nutri Marina Cardoso · retrato de 15/12/2026**

Este documento complementa o [documentacao-comercial-15-12.md](documentacao-comercial-15-12.md). Aqui está só o **suporte**: como ele funciona hoje, os robôs, as regras e, na ordem em que aconteceram, todas as mudanças que fizemos.

De onde vêm as informações: ligado e desligado foram conferidos no n8n em 15/12. O restante vem dos registros das sessões de trabalho. O que não deu para conferir ao vivo está marcado como **"a conferir"**.

---

## Sumário

1. [Visão geral](#1-visão-geral)
2. [Onde o suporte acontece](#2-onde-o-suporte-acontece)
3. [Os três robôs do suporte](#3-os-três-robôs-do-suporte)
4. [Os agentes (um por assunto)](#4-os-agentes-um-por-assunto)
5. [Como cada situação é tratada](#5-como-cada-situação-é-tratada)
6. [Acompanhamento de 90 dias, do pagamento ao plano](#6-acompanhamento-de-90-dias-do-pagamento-ao-plano)
7. [Login automático da Cademi](#7-login-automático-da-cademi)
8. [Venda dentro do suporte](#8-venda-dentro-do-suporte)
9. [Proteções e avisos](#9-proteções-e-avisos)
10. [Etiquetas, pastas e quem atende](#10-etiquetas-pastas-e-quem-atende)
11. [Mudanças já feitas, em ordem](#11-mudanças-já-feitas-em-ordem)
12. [Incidentes e o que foi feito](#12-incidentes-e-o-que-foi-feito)
13. [Pendências do suporte](#13-pendências-do-suporte)
14. [Não mexer](#14-não-mexer)

---

## 1. Visão geral

Até o começo de dezembro o suporte era manual ou rodava em robôs antigos, numa outra conta do n8n que não enxergávamos. Em 07/12 começamos a organizar o suporte no mesmo molde do comercial, e em 08/12 trouxemos os robôs para o nosso n8n.

Hoje o suporte funciona assim:

1. A cliente chama pelo WhatsApp (botão "Vim da plataforma" da área de membros), pelo chat do site ou pelo Direct do Instagram.
2. Um robô responde como se fosse a Marina, usando o agente do assunto dela (acesso, reembolso, dúvida de produto, acompanhamento).
3. O objetivo é **resolver de uma vez só**, sem passar para a equipe. Só o que realmente precisa de gente é atribuído à Marina, em silêncio.
4. Depois de resolvido, no dia seguinte, o robô pode puxar a conversa para uma venda.

**Princípio nº 1 do suporte:** resolver o problema de uma vez, com resposta completa, para a cliente não voltar no mesmo assunto.

---

## 2. Onde o suporte acontece

**Chatwoot do suporte** (endereço com final a21c, conta 1). É separado do Chatwoot comercial e os dois nunca se misturam.

| Caixa | Número ou canal | Uso |
|---|---|---|
| 8 | 31 95349-2592 | Acompanhamento 90D e botão "Vim da plataforma" da Cademi |
| 10 · BM07 | 31 95347-1404 | **Número certo para disparos e avisos do suporte**. Os robôs também respondem nela |
| 9 | 31 93621-0094 | Não consegue mandar modelo (limite de spam) |
| 4, 6, 7 | Chat do site | "Dose Saudável!", "dose saudavel 2" e "Júlia" |
| Instagram | Direct, pelo ManyChat | Robô do Direct |

Modelos da caixa 10: os `gio_continuidade_90d_*` são de marketing. Usar os utility (`atualizacao_conversa`, `continuidade_conversa`, `gio_continuidade_conversa_oii/eii`).

**Chaves da API do Claude:** o suporte tem chaves separadas do comercial. Uma para o Suporte Geral e o Direct, outra só para o 90D. Assim o gasto de um não derruba o outro.

---

### O que já está migrado no suporte

O suporte já atendia pelo Chatwoot. A migração aqui foi trazer os robôs da outra conta do n8n para a nossa, em 08/12. Situação conferida no n8n em 15/12 às 17h20: **tudo ligado**.

| Peça | Situação |
|---|---|
| Robô Suporte Geral (WhatsApp e chat do site) | Migrado e ligado |
| Robô Acompanhamento 90D | Migrado e ligado |
| Robô do Direct do Instagram | Migrado e ligado |
| Entrega do 90D pela Hotmart (compra aprovada, pendentes e reembolsos) | Migrada e ligada |
| Sequência do disparo, fichas e liberar planejamento | Migrados e ligados |
| Reenviar acesso (Cademi) e login automático | Migrados e ligados |
| Vigias (sem resposta, 10 minutos, crédito da API) | Ligados |
| Memória do 90D | Saiu do Google Sheets, está no Redis |
| Chaves do Claude coladas nos fluxos antigos | Trocadas por credenciais |
| "Validar comprovante" | Não foi migrado, por decisão sua |
| Instagram Consulta (robô antigo) | Desligado a seu pedido |

---

## 3. Os três robôs do suporte

### 3.1 Suporte Geral

- **Atende:** WhatsApp e chat do site, todos os produtos (Ritual dos Chás, Dieta Hormonal, Super Combo, Manipulados, Top 10 Suplementos, Libido, Thermo Dose, Dose Vida, acompanhamento).
- **Como decide:** faz a triagem do assunto e usa o agente certo.
- **Consulta as compras** da cliente pelo telefone ou e-mail (fica sem dados enquanto o Supabase estiver bloqueado).
- **Madrugada:** quem escreve de madrugada é respondida às 8h.

### 3.2 Acompanhamento 90 dias (90D)

- **Atende:** as pacientes que compraram o acompanhamento de 90 dias.
- **Faz:** boas-vindas, cobrança e recebimento das fichas, dúvidas do dia a dia, aviso de que o plano está pronto.
- **Memória:** o histórico e a fase de cada paciente ficam no Redis (últimas 40 trocas, guardadas por 180 dias).

### 3.3 Direct do Instagram

- **Atende:** quem chama no Direct.
- **Faz:** suporte (acesso, dúvidas) e a venda do Ritual dos Chás por R$ 37.
- **Só passa para o comercial** quem quer consulta.
- **Madrugada:** as respostas saem às 8h.

### O que os três têm em comum

- Falam como a Marina, em primeira pessoa, sem parecer robô.
- Nunca citam "equipe" nem dizem que vão transferir.
- Cumprimentam só na primeira resposta.
- Sem traços nas mensagens, sempre vírgula.
- Mulheres "a partir dos 35 anos", nunca "40+".
- Nunca prometem quilos nem prazo, nunca citam remédio.
- Juntam mensagens picadas antes de responder (espera de 30 segundos).

---

## 4. Os agentes (um por assunto)

Ficam na pasta `suporte/agentes/`. Cada arquivo é o "manual" de um assunto.

| Arquivo | Assunto |
|---|---|
| 00 | Regras gerais (valem para todos) |
| 01 | Triagem (descobre o assunto) |
| 02 | Acesso e reembolso |
| 03 | Ritual dos Chás |
| 04 | Fórmula de Manipulados |
| 05 | Top 10 Suplementos |
| 06 | Libido |
| 07 | Dieta Hormonal |
| 08 | Thermo Dose |
| 09 | Dose Vida |
| 10 | Acompanhamento 90 dias |
| 11 | Venda pós-suporte |
| 12 | Plano personalizado |

As bases de conhecimento dos produtos ficam em `suporte/base/`. As suas decisões valem mais que os PDFs originais. O ponto de partida para continuar esse trabalho é `suporte/LEIA-ME.md`.

---

## 5. Como cada situação é tratada

### Acesso ("não consegui entrar", "não recebi")

1. O robô procura o **link de login automático** da cliente e manda: "preparei um acesso direto pra você, é só tocar no link abaixo…".
2. Se não achar o link, pede **só o e-mail da compra**.
3. Nunca manda senha 123456 (existe uma trava no código contra isso).
4. Só vai para a Marina depois que o link automático falhar.
5. Quando a cliente confirma que resolveu, a etiqueta `aguardando-humano` sai sozinha.

Outros casos de acesso:

- "Só aparece cápsulas": é só descer a tela.
- "O guia dos chás não abre": tocar no Ritual, depois na página Chás Hormonais, tocar de novo no Guia e esperar carregar.
- Login falhou: usar o mesmo e-mail da compra.
- E-mail errado ou material que não aparece: o robô resolve, não passa para a Marina.
- Compra não encontrada: pede outro e-mail uma vez.

### Reembolso e cancelamento

1. Primeiro pergunta se ela conseguiu acessar.
2. Não acessou: reenvia o acesso. A maioria desiste do reembolso depois disso.
3. Acessou: pergunta o motivo uma vez e tenta resolver.
4. Insistiu: manda o formulário, sem oferta nenhuma.

**O robô nunca oferece reembolso por conta própria**, nem para cliente irritada. Só trata se ela pedir.

### Dúvidas de produto

- "Os chás vão ser enviados?": resposta fixa. Os chás ficam na plataforma, com sintoma, ingredientes e preparo, e os ingredientes custam menos de R$ 5. Termina com "Você conseguiu acessar?".
- "Tenho que pagar mais R$ 97?": explicar que o upsell é opcional.
- Dieta Hormonal: a etapa 2 libera 7 dias depois da compra e só funciona com a etapa 1 feita certinho.
- Fórmula de Manipulados (R$ 97): a página não promete acompanhamento.
- Thermo Dose e Dose Vida: como tomar, composição, um frasco dura 1 mês.

### Desabafo

"Não quero mais viver assim" sobre o corpo é desabafo: acolher, dizer que vai dar certo e que ela precisa de foco. O CVV só entra com sinal real de risco.

### Quando o robô não resolve

- Atribui a conversa à Marina no Chatwoot, **sem mandar mensagem** do tipo "vou passar para a equipe". A resposta para a cliente é "vou conferir aqui e já te retorno".
- Etiqueta `aguardando-humano`.
- Casos que ficam com a Marina: reembolso que insiste, ameaça, pagamento em dobro, rastreio e produto físico.

---

## 6. Acompanhamento de 90 dias, do pagamento ao plano

| Passo | O que acontece | Fluxo |
|---|---|---|
| 1 | A Hotmart avisa a compra aprovada | "Hotmart, compra aprovada → entrega do 90D" (um para o link do comercial, outro para o produto da Black) |
| 2 | A cliente entra na sequência de mensagens de entrada | "Sequência do disparo do 90D" |
| 3 | A cliente é cadastrada na planilha de pacientes | "Planilha Pacientes" (só R$ 397) |
| 4 | Ela preenche as fichas | "Fichas, receber preenchimento" |
| 5 | Com as 4 fichas preenchidas, o planejamento é liberado | "Liberar planejamento" (confere a cada 15 min) |
| 6 | Dúvidas do dia a dia | Robô 90D |
| 7 | Compra pendente ou reembolso | "Hotmart, pendentes e reembolsos": põe a etiqueta de reembolso, tira do disparo e deixa nota interna |

**Regras:**

- O plano é personalizado pelas fichas, nunca uma dieta geral.
- O acompanhamento de 90 dias não pede exames. A consulta individual pode pedir.
- O R$ 127 não tem dieta personalizada. Desde 15/12 ele entra na entrega igual ao R$ 397, "por enquanto".
- Compradoras da Black ficam no manual com a Marina, fora do disparo e das fichas.
- Boas-vindas de quem comprou pelo comercial: "vou te chamar no contato exclusivo", sem link.

---

## 7. Login automático da Cademi

É a mudança que mais reduziu trabalho da equipe. Em 15/12, **253 de 826 conversas da fila eram só acesso**.

**Como funciona:**

1. A Cademi avisa o n8n a cada aluna criada ou entrega adicionada, e manda o link de login direto dela. O n8n guarda por 1 ano.
2. Para alunas antigas, o n8n busca o link na Cademi pelo e-mail.
3. Uma "central" decide se pode entregar o link, com 3 níveis de conferência:
   - **WhatsApp:** o telefone da conversa tem que bater com a compra.
   - **Instagram:** o e-mail e o WhatsApp informados têm que ser da mesma compra.
   - **Chat do site:** o e-mail digitado precisa ter uma compra no banco.
4. Suporte, 90D, Direct e o comercial usam a mesma central.

**Regras:** não criar conta nem entrega na Cademi pelos robôs. Não forjar links.

---

## 8. Venda dentro do suporte

- A venda nunca acontece no mesmo atendimento. O robô resolve o suporte e, **no dia seguinte, dentro da janela de 24 horas**, puxa a conversa para conhecer a cliente e oferecer o produto ligado à dor dela.
- O carro-chefe é o acompanhamento de 90 dias.
- Thermo Dose e Dose Vida usam a mesma oferta do comercial (dor → explicação → "é prioridade?" → 6 meses, 3 meses e presente → objeção → ponte → kit de 1 mês), com a explicação em texto. No 90D não tem o presente do acompanhamento, porque ela já é aluna.
- **No Instagram** o robô vende o Ritual dos Chás: chás exclusivos → sintomas e fase → "condição muito especial" → interesse → 12x de R$ 4,06 ou R$ 37 → link. Nunca fala nome de produto, fala "protocolo".
- Quem tem a etiqueta `acompanhamento-90-dias` já comprou e nunca recebe oferta.
- As vendas do suporte têm link próprio e aparecem no card **Suporte** da dash de vendas.

---

## 9. Proteções e avisos

| Proteção | O que faz |
|---|---|
| Vigia do suporte, sem resposta | A cada 10 min acha conversa do suporte sem resposta |
| Vigia "resposta obrigatória em 10 min" | WhatsApp e Instagram |
| Vigia de crédito da API | A cada 15 min testa as chaves do suporte e do 90D. Sem crédito, avisa no seu WhatsApp pela caixa 10 e repete de hora em hora |
| Retomar às 8h | Responde de manhã quem escreveu de madrugada |
| Cache das regras | As regras fixas dos robôs ficam em cache, o que baixou o maior custo da API do suporte |

A Anthropic não mostra o saldo. O vigia só percebe quando o crédito **acaba**. O recomendado é ligar a recarga automática.

---

## 10. Etiquetas, pastas e quem atende

**Etiquetas:**

| Etiqueta | Significado |
|---|---|
| `aguardando-humano` | Conversa atribuída a uma pessoa |
| `aguardando-atendimento` | Só para a madrugada (0h às 8h) |
| `ia-atendendo` | O robô está cuidando |
| `acompanhamento-90-dias` | Comprou o acompanhamento |
| `black-friday` | Compradora da Black |
| `reembolso` | Pediu reembolso (entra quando sai o formulário) |
| `em-disparo` | Está na sequência de mensagens do 90D |

**Pastas** (filtros salvos por etiqueta): Acompanhamento 90D, Black Friday, Área de login, Área de membros, Bio do Insta, Dose Vida, Thermo Dose, Reembolso. As quatro de produto são só para quem comprou.

**Pessoas:** a Marina e a Maisa usam o mesmo login (Marina Cardoso). O robô atribui direto a esse usuário.

---

## 11. Mudanças já feitas, em ordem

### 07/12 · Começo da organização

- Recebidas as bases de conhecimento dos produtos.
- Suas decisões: sem transferência para humano, falar como a Marina, resolver de uma vez, vender depois do suporte, reembolso começa resolvendo o acesso.

### 08/12 · Agentes e migração dos robôs

- Suporte reorganizado em **um agente por assunto** (13 arquivos).
- Conectado o Chatwoot do suporte ao nosso n8n. Criadas as 8 pastas.
- **Os robôs antigos foram copiados para a nossa conta do n8n** (Suporte, 90D, Direct, sequência, Hotmart, fichas, liberar planejamento, vigia, reenvio de acesso). As chaves coladas à mão nos fluxos viraram credenciais.
- O suporte passou a ser de **todos os produtos**, não só Dieta Hormonal.
- Decidido não migrar o "validar comprovante" (a compra já vem da Hotmart).
- Dados do Redis antigo copiados para o nosso.
- Corrigido o tráfego excessivo no banco de vendas.

### 09/12 · Agentes ligados no robô

- Agentes ligados no Suporte Geral.
- Robô nunca cita equipe e atribui em silêncio à Marina.
- Reembolso com a sequência acesso → motivo → formulário.
- Venda pós-suporte só no dia seguinte.
- Regra do upsell de R$ 97 opcional.

### 10/12 · Reembolso, vendas e Black

- Robôs nunca oferecem reembolso.
- Sem traços nas respostas (trava no código do Suporte e do 90D).
- Link próprio do suporte e card **Suporte** na dash de vendas.
- Compradoras da Black separadas do 90D.
- Venda só no robô do Suporte para quem já tem o acompanhamento.

### 11/12 · Login automático e memória do 90D

- **Login automático da Cademi** ligado no Suporte, no 90D, no Direct e no comercial. 27 clientes que não conseguiam entrar receberam o link no mesmo dia.
- Histórico e fase do 90D saíram do Google Sheets e foram para o Redis. Isso acabou com as boas-vindas repetidas a cada mensagem.
- Etiqueta `aguardando-humano` criada, 691 conversas ajustadas.
- Respostas fixas: chás na plataforma, guia que não abre, descer a tela.
- Direct passa a vender o Ritual por R$ 37 e só manda para o comercial quem quer consulta.
- Sem "Oi" repetido.
- Thermo Dose sem contraindicação na gravidez.

### 12 a 13/12

- Edge function da dash de vendas publicada na Lovable (card Suporte).
- Recuperação das conversas depois da falta de crédito (ver incidentes).

### 14/12 · Custo, crédito e oferta única

- **Cache das regras** nos três robôs.
- **Vigia de crédito da API** criado.
- Caixa 10 (31 95347-1404) definida como número de disparos e avisos.
- Trava contra login com senha 123456.
- Oferta de Thermo e Dose Vida igual à do comercial nos três robôs.
- 29 conversas que tinham ido para a Marina só por acesso foram devolvidas ao robô.
- Direct: nunca nome de produto, resposta leve a story, "paguei e não recebi" resolvido na hora.

### 15/12 · Acesso sem a equipe e entrega do 90D

- Link de acesso voltou a funcionar mesmo com o banco de vendas bloqueado.
- Sem link, o robô pede só o e-mail, sem frases soltas.
- A etiqueta `aguardando-humano` sai quando a cliente confirma que resolveu.
- **Entrega automática do 90D corrigida.** Ela estava parada desde 10/12.
- R$ 127 incluído na entrega igual ao R$ 397.

---

## 12. Incidentes e o que foi feito

| Quando | O que aconteceu | O que foi feito |
|---|---|---|
| 11/12, 13h às 14h | A caixa 8 passou a falhar todos os envios por pagamento na Meta (128 falhas) | Robôs pausados. Resolvido no mesmo dia: religados, 121 reenviadas e 15 respondidas, sem falhas |
| 11/12 | Robô 90D repetia "Seja muito bem-vinda" | Histórico e fase migrados para o Redis |
| 11/12, 3 minutos | Um ajuste do login automático derrubou respostas | Corrigido, 7 conversas reprocessadas |
| 12/12 (sábado), 10h às 23h | Robô parado por falta de crédito | Lista das conversas guardada para reprocessar |
| 13/12, 11h às 15h | Crédito da API do suporte acabou | Reposto. 317 conversas do Chatwoot e 24 do Instagram reprocessadas, sem falhas |
| 14/12 | Caixa 8 de novo com erro de pagamento na Meta (mais de 109 mensagens) | Avisos e disparos passaram para a caixa 10 |
| 14/12, 16h | Saldo da API do suporte acabou de novo | Os 3 robôs foram pausados. Em 15/12 estão ligados no n8n |
| 10 a 15/12 | Entrega do 90D parada sem ninguém perceber (erro no registro do Redis depois da migração). Uma cliente esperou 4 dias | Corrigido em 15/12 às 13h47 |

**Lições:**

- Depois de migrar dados, conferir cada fluxo que usa esses dados.
- Nó extra depois do envio precisa continuar mesmo com erro, senão trava o resto.
- Sempre referenciar credencial pelo identificador, não pelo nome.
- Quando acaba crédito ou pagamento, tudo para de uma vez. Recarga automática evita.

---

## 13. Pendências do suporte

### Precisam de decisão sua

1. **Compras do 90D de 10 a 15/12** não foram reenviadas. Antes de reenviar, conferir quem já foi atendida.
2. **Pagamento da Meta do 31 95349-2592 (caixa 8).** Quando resolver: teste, depois reenviar o que falhou (dentro da janela, reprocessar; fora, modelo). **A conferir** se já foi pago.
3. **Sábado 12/12:** 131 conversas do chat do site prontas para reprocessar, esperando seu OK. Mais 224 da caixa 8, que dependem do pagamento.
4. **Formulário de reembolso com código inválido** (6 casos, um deles com ameaça de contestar no cartão). Sugestão: a Marina tratar pelo WhatsApp.
5. **Etiqueta de reembolso:** entra já no primeiro pedido ou só quando sai o formulário?
6. **E-mail informado sem compra:** o robô deve atribuir à Marina sozinho?
7. **Reter no reembolso:** quer que o robô tente entender o motivo antes do formulário em todos os casos?

### Falta fazer

- Texto do passo a passo do reembolso e ajustes do downsell.
- Casos ainda sem regra: atraso ou erro de entrega, produto que não aparece na Cademi, reembolso depois de 7 dias, cobrança e nota fiscal.
- Gravação na aba Pacientes da planilha do 90D ainda dá erro de permissão (não afeta as respostas).
- Robôs do Suporte e do Direct ainda não avisam sozinhos quando o crédito acaba (o vigia cobre, mas só percebe depois).
- Organização final das etiquetas do Chatwoot do suporte (você ficou de passar a lista).
- Preencher o e-mail dos contatos novos no Chatwoot.
- Repetir o levantamento de eficácia do robô para comparar com 11/12.

### A conferir na primeira ocorrência real

- Próxima venda do suporte caindo no card Suporte da dash.
- Primeira venda do Ritual pelo Instagram.
- Primeira compra de R$ 127 entrando na entrega do 90D.
- Aproveitamento do cache (custo) depois que os robôs foram religados.

---

## 14. Não mexer

- Webhooks da Cademi de entrega da Dieta Hormonal e do Termo assinado.
- UTMs dos links.
- Instagram Consulta (desligado a seu pedido).
- Black: fica no manual com a Marina.
- Caixa 10: só para disparos e avisos.
- Fluxos do comercial. Suporte e comercial são tratados em chats separados e nunca se misturam.

**Para continuar o suporte em um chat novo:** "continua passagens/suporte-chatwoot-suporte.md".
