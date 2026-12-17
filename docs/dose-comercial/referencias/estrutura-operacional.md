# Comercial Dose Saudável — Estrutura operacional

Dec 17, 2026 · @Raphael Ciolette

## Resumo

O time Comercial converte em produto físico (Thermo Dose e Dose Vida) os leads que não compraram no upsell nem no webinário. A meta é sair de \~1% para 5% de conversão, com 80 a 90% do processo feito por IA.

| Quem | Papel |
| --- | --- |
| Raphael | Head de Infra Comercial: inteligência comercial, dados, leadscore, agentes de IA, RevOps |
| Thiago | Vendedor por ligação: leads mais quentes e engajados |
| Giovanni | Vendedor por WhatsApp: leads objetivos, que digitam pouco |
| Agente SDR | Dispara, qualifica, diagnostica e roteia o lead para Thiago ou Giovanni |
| Agente de Suporte | Acesso, login, pagamento e dúvidas de rotina das alunas |
| Marina | Voz da marca; responde 1h/dia às dúvidas novas que alimentam o RAG |
| Pedro | Sócio; define faixa de preço e prioridades |
| Vitor (Vitinho) | Infra geral da empresa e estrutura do Supabase |
| Jonas | Time de Aquisição |

Projeto Dose Saudável, sem vínculo com a ROI Ventures. Prioridade atual: agente de Suporte/CS e dados da jornada, a pedido da Marina.

**Decisões já fechadas:**

- Viu o pitch e não comprou = lead do Comercial, a partir da meia-noite.
- Com webinários pausados, o lead vai ao Comercial logo depois do upsell sem compra.
- O e-mail é a chave do lead; o telefone casa duplicados.
- Leadscore com pontuação e faixa A–E; dinheiro pesa mais, depois necessidade e urgência.
- Suporte/CS e SDR têm números separados e compartilham a mesma base.
- O SDR tem 3 saídas: checkout direto, Giovanni (WhatsApp) ou Thiago (ligação).
- A oferta do D+1 segue o valor apresentado no webinário da véspera.
- Script de ligação registrado por anotação do vendedor; gravação fica para depois.

## Jornada do lead

*Diagram: O lead chega ao Comercial depois do webinário, à meia-noite (jornada do lead · anúncio ao Comercial)*

Cada etapa tem um dono e uma saída clara:

1. **Quiz sem compra:** a lead recebe score para o SDR abordar depois. Pode ser usada para reativar o webinário de recuperação.
2. **Aquisição (comprou no checkout do quiz):** produto principal → WhatsApp pedindo a anamnese → anamnese preenchida → magic link da Cademi no WhatsApp → no fim da anamnese, vídeo e checkout do upsell de produto físico.
3. **Upsell:** se comprar, registrar produtos e jornada. Se não comprar, vira lead do Comercial (regra atual, com os webinários pausados).
4. **Webinário (quando ativo):** separar quem assistiu, quem não assistiu, quem viu ou não o pitch e quem clicou no checkout. Quem não comprou passa ao Comercial à meia-noite; quem não assistiu ganha mais 1 dia de convite.
5. **Comercial:** o SDR abre a conversa no D+1.

## Cenários de entrada no Comercial

O lead entra no Comercial à meia-noite, quando o time de Webinário encerra o dia. No D+1, o Agente SDR dispara um template diferente para cada cenário, sempre citando a aula e a oferta do dia anterior.

| Cenário | Tag de origem | Objetivo da 1ª mensagem | Exemplo de abertura |
| --- | --- | --- | --- |
| Entrou no webinário e saiu antes do pitch | `web_saiu_antes_pitch` | Entender por que saiu e se ficou dúvida | “Vi que você entrou na aula de ontem mas não ficou até o final. Ficou alguma dúvida?” |
| Viu o pitch e não clicou no checkout | `web_viu_pitch_sem_clique` | Entender o desinteresse ou a dúvida | “O que achou da proposta da Marina ontem? Ficou alguma dúvida?” |
| Clicou no checkout e não comprou | `web_checkout_abandonado` | Achar o motivo (pagamento, preço, dúvida) e recuperar | “Vi que ontem você teve interesse na oferta. O que aconteceu?” |
| Não compareceu em 2 dias de convite | `web_nao_compareceu_2d` | Entender por que não foi e se acompanha o conteúdo | “Te convidamos para as aulas e você não conseguiu ir. Está acompanhando o conteúdo?” |
| Sem webinário ativo: saiu do upsell sem comprar | `upsell_nao_comprou` | Qualificar a partir da anamnese | A definir |
| Comercial receptivo: viu aula ou ebook do produto na área de membros | `receptivo_conteudo_produto` | Aproveitar o interesse | A definir |

Regras:

- Viu o pitch e não comprou = lead do Comercial. Não existe mais esse lead com o time de Recuperação.
- Não assistiu hoje: o Webinário ainda convida por mais 1 dia. Depois do 2º dia sem presença, o lead vai para o Comercial.
- Enquanto os webinários estiverem pausados, o lead passa para o Comercial logo após a anamnese e o upsell.
- O SDR só faz pitch direto em casos claros, como “não consegui pagar” ou “esqueci de pagar”. Nesses casos ele envia o link.
- Lead com o Comercial sem nenhuma interação em 48h segue para a próxima etapa. Se estiver conversando (“pago quinta”), o vendedor mantém.

## Leadscore e roteamento

O score combina o quiz (pré-compra) e a anamnese (pós-compra, ficha de onboarding) com o comportamento na jornada. O resultado é uma pontuação e uma faixa de A a E. Primeiro construímos a mecânica; os pesos finais são validados com a Marina.

**Peso dos critérios (ordem combinada):**

1. Dinheiro: renda compatível, já investiu em tratamento, usou caneta emagrecedora ou remédios.
2. Necessidade e urgência: idade, o que mais incomoda, tentativas anteriores.
3. Engajamento: assistiu o webinário inteiro, clicou no checkout, acessou a área de membros, tempo entre compra e 1º acesso.
4. Histórico de ganho e perda: os motivos registrados recalibram o score ao longo do tempo.

| Faixa | Quem trabalha | Canal |
| --- | --- | --- |
| A | Thiago | Ligação |
| B | Thiago ou Giovanni, conforme o comportamento | Ligação ou WhatsApp |
| C | Giovanni | WhatsApp |
| D | Agente SDR, passa para humano só se esquentar | WhatsApp |
| E | Só Agente SDR, ou não trabalhado | WhatsApp |

**Regras de roteamento do SDR (3 saídas: link do checkout direto, Giovanni ou Thiago; detalhar aos poucos):**

- Conversa longa, muitos áudios, muita interação → ligação com o Thiago.
- Digita pouco, quer respostas objetivas → WhatsApp com o Giovanni.
- Dúvida de produto ou solução sem resposta na base → passa na hora para Thiago ou Giovanni.
- Leads perdidos na Aquisição podem ser reativados pelo SDR, mas isso depende de alinhar com o time do Jonas.
- Distribuição entre os vendedores começa igual; depois é ajustada pela conversão de cada um por tipo de lead.

## Ofertas e preço

A primeira oferta do Comercial nunca contradiz a do webinário do dia anterior. Os preços dos físicos ainda não estão fechados; o Pedro liberou trabalhar entre R$ 697 e R$ 997 (12 meses).

| Etapa | Oferta | Preço | Time |
| --- | --- | --- | --- |
| Front (após o quiz) | Curso, Ebook e App: Dieta, Mix de Chás, Mix de Ervas | R$ 37 | Aquisição |
| Upsell (após a anamnese) | Dieta Personalizada + manipulados; já oferece os encapsulados | R$ 99 | Aquisição |
| Webinário de recuperação (não comprou o front) | Combo com todos os produtos | R$ 197 ou R$ 297 (confirmar) | Recuperação |
| Webinário diário e live semanal | Thermo Dose ou Dose Vida | R$ 697 a R$ 997 / 12 meses | Webinário |
| Comercial D+1 | O produto do webinário que ela viu | Mesmo valor da oferta de ontem | Comercial |
| Meteórico | Oferta de fim de semana ou fim de mês para quem não comprou | A definir | Meteórico |

- Ontem foi R$ 697: o SDR não abre com R$ 997.
- Ontem foi R$ 997: o SDR não abre com R$ 697.
- Na ligação, o Thiago oferece o que fizer mais sentido para a cliente, dentro do que já foi apresentado no webinário.
- Quem compra no webinário de recuperação provavelmente segue para o webinário de encapsulados.

## Agentes de IA e RAG

Os dois agentes compartilham o mesmo cérebro e o mesmo banco, mas usam números separados. O Suporte é a prioridade, porque a IA atual gera experiência ruim.

|  | Agente de Suporte (prioridade) | Agente SDR |
| --- | --- | --- |
| Número | 1 número de Suporte/CS, o mesmo que envia os acessos; nunca dispara | Números de disparo + contingência |
| Função | Suporte e CS: envio de acessos e magic link, atualizações da Cademi, login, cartão e pagamento, dúvidas de rotina | Disparos ativos; identifica demanda, dores, objeções e perfil, usando o quiz e a anamnese de cada aluna para personalizar o atendimento |
| Ordem | Resolve, confirma que ela acessou, só depois coloca na jornada (convite pro webinário) | Abre pelo cenário, qualifica, entrega o lead quente ao vendedor na quebra de objeção |
| Vende? | Pode convidar para o webinário | Só faz pitch quando a cliente pede o link (“não consegui pagar”) |
| Sem resposta na base | Bloqueia tema arriscado e passa para humano | Passa na hora para Thiago ou Giovanni |

**Tom:** fala como a Marina, usando webinários e áudios dela como modelo. Sem acolhimento artificial (“eu compreendo perfeitamente”). Sempre usa o histórico da cliente e só responde com o que está no conteúdo da Dose.

**Ciclo do RAG com a Marina:**

1. Toda dúvida ou objeção nova vai para uma base.
2. Todo dia sai uma página com o que surgiu de novo.
3. A Marina responde no tom dela, em texto ou áudio (\~1h por dia).
4. A resposta entra na base e a IA passa a consultá-la.

**Fontes de conhecimento:**

- Scripts do Thiago (ligação) e do Giovanni (WhatsApp)
- Anotações dos vendedores sobre as ligações (gravação fica para depois)
- Áudios prontos da Marina que já existem no GHL e em outros lugares
- Conversas ganhas e perdidas, com o motivo registrado

**Inteligência contínua:** registrar motivos de ganho e perda, mapear gatilhos e objeções e rodar testes A/B de 3 coisas — a copy do disparo, o script do X1 e o script da ligação. Cada resultado precisa mostrar qual versão o gerou, comparando leads em condições parecidas.

## Dados e identidade do lead

Um único Supabase de clientes, separado por tabelas e alinhado com o Vitor. O CRM do Comercial abre o perfil da lead e mostra a jornada inteira, do anúncio até o momento do contato.

**Identidade:** o e-mail é a chave padrão para tudo (CRM, disparos, cruzamentos). O telefone resolve quem comprou com e-mail diferente ou digitado errado. Confirmar se o quiz já coleta e-mail.

| Bloco | O que guardar |
| --- | --- |
| Pesquisas | Respostas do quiz de venda, da anamnese e da pesquisa de produtos |
| Compra | Front, upsell, webinário, comercial: produto, valor, data, origem |
| Área de membros (Cademi) | Tempo entre compra e 1º acesso em faixas (<1h, 3h, 5h, 12h), aulas assistidas, onde parou, viu aula ou ebook de produto |
| Webinário | Convidada, compareceu, saiu antes do pitch, viu o pitch, clicou no checkout, comprou |
| WhatsApp e Comercial | Disparos, respostas, template usado, vendedor, motivo de ganho ou perda |
| Instagram e e-mail | Eventos de engajamento |
| Conversacional | Respostas que a cliente dá à IA |
| Score | Pontuação, faixa A–E, data do cálculo |

**Campos personalizados no lugar de tags soltas:** cada categoria vira um campo de múltipla escolha com valores fixos, definidos antes. Giovanni e Thiago atualizam esses campos a cada atendimento. Os valores abaixo são exemplos para validar.

| Campo | Exemplos de valores |
| --- | --- |
| Jornada e ações | quiz respondido, comprou front, anamnese preenchida, acessou Cademi, viu upsell |
| Eventos | entrou no webinário, saiu antes do pitch, viu o pitch, clicou no checkout |
| Disparos | D+1 enviado, versão do template, follow-up 1, follow-up 2 |
| Engajamento | respondeu, mandou áudio, 48h sem resposta |
| Atualizações | vendedor responsável, faixa do score, motivo de perda, próxima ação |
| Compras | front, upsell, combo da recuperação, Thermo Dose, Dose Vida |

**Acesso à Cademi:** a Cademi parece permitir enviar um link mágico de acesso pelo WhatsApp. O link vai assim que a aluna termina a anamnese; quem não preencheu é levada a preencher para receber o acesso. O Giovanni precisa confirmar o teste.

## Estrutura sugerida para o Notion

Troque a página única “Comercial \[COM\]” por 6 páginas fixas e 1 base de tarefas por frente. Assim cada assunto vira um chat ou agente separado no Claude.

1. **00 · Visão geral** — metas (1% → 5%), pessoas e papéis, links para as outras páginas.
2. **01 · Jornada e janelas** — o fluxo do anúncio ao Comercial, as janelas de tempo e quem é dono do lead em cada etapa (substitui a página vazia “Fluxo e Jornada do Lead”).
3. **02 · Playbook Comercial** — cenários e templates D+1, scripts do Thiago e do Giovanni, regras de oferta e preço, catálogo de objeções.
4. **03 · Leadscore e roteamento** — critérios, pesos, faixas A–E, regras de distribuição.
5. **04 · Agentes de IA** — subpáginas Suporte e SDR, página diária de dúvidas novas para a Marina, base de respostas aprovadas.
6. **05 · Dados e ativos** — Supabase, lista de tags, links, ofertas, ferramentas, números e WABAs.
7. **Base de tarefas do Comercial** — as 12 tarefas atuais com uma propriedade “Frente” (Jornada, Playbook, Leadscore, Agentes, Dados) e prazo preenchido.

Também vale criar 2 bases de registro:

- **Testes A/B** — teste, versão A, versão B, tipo (disparo, X1, ligação), período, faixa do lead, resultado.
- **Ganhos e perdas** — lead, cenário, vendedor, resultado, motivo, objeção principal, fonte (anotação, conversa ou ligação).

## Sprints e documentos de referência

A ordem segue o pedido da Marina, de qualidade da entrega antes de volume. O fim de ano vira janela de organização. Datas, conversas e riscos estão no [Plano de execução](https://claude.ai/artifact/4uSboFctunzKQCcZQMB5hX).

| Sprint | Foco | Documento | Janela proposta |
| --- | --- | --- | --- |
| 0 | Alinhamento com Marina, Vitor, Pedro e Jonas; acessos; decisão do CRM | [Plano de execução](https://claude.ai/artifact/4uSboFctunzKQCcZQMB5hX) | 18 a 23/12 |
| 1 | Agente de Suporte/CS e acesso após a anamnese | [Agente de Suporte/CS](https://claude.ai/artifact/4ZaGiaBVpfhaeRd2r6Z1KJ) | 26/12 a 09/01 |
| 2 | Dados e rastreio da jornada (em paralelo à 1) | [Dados, leadscore e CRM](https://claude.ai/artifact/LfLhhkLEtUeK6A63iBw4sd) | 26/12 a 16/01 |
| 3 | Leadscore e CRM | [Dados, leadscore e CRM](https://claude.ai/artifact/LfLhhkLEtUeK6A63iBw4sd) | 05 a 23/01 |
| 4 | Agente SDR e distribuição | Este documento, seção de agentes | 19/01 a 06/02 |
| 5 | Inteligência contínua | Este documento | A partir de fevereiro |

No Notion, a base de tarefas do Comercial ganha uma propriedade “Sprint”, e cada tarefa atual entra em uma delas.

## Pendências

Faltam 12 definições. As 3 primeiras travam o início da operação.

- [ ] Janelas de tempo exatas de cada etapa (Raphael vai passar)
- [ ] Preço final do Thermo Dose e do Dose Vida, e qual webinário oferece cada um
- [ ] Remarcar a call com a Marina (a de 16/12 não aconteceu): validar critérios e pesos do leadscore e o processo diário de revisão do RAG
- [ ] Confirmar o mapeamento das faixas B, C e D para Thiago, Giovanni e SDR (proposta deste documento)
- [ ] Preço do combo do webinário de recuperação: R$ 197 ou R$ 297
- [ ] Confirmar se o quiz coleta e-mail
- [ ] Confirmar o link mágico da Cademi pelo WhatsApp (teste do Giovanni)
- [ ] Definir com o time do Jonas a reativação de leads perdidos na Aquisição pelo SDR
- [ ] Templates dos cenários sem webinário e do Comercial receptivo
- [ ] Levantar os áudios prontos da Marina (GHL e outros) para usar nos agentes
- [ ] Quantidade de números de disparo e de contingência
- [ ] Texto e momento do convite para o webinário dentro do Suporte
