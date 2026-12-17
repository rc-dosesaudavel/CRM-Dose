# Plano de execução — Comercial Dose (virada 2026/2027)

Dec 17, 2026 · @Raphael Ciolette

## Prioridades

A ordem é qualidade de entrega antes de volume, a pedido da Marina: quem entra no ecossistema precisa receber acesso, ser acompanhada e ter suporte bom antes de a Dose escalar a venda.

1. **Agente de Suporte/CS:** acesso entregue logo após a anamnese, acompanhamento da aluna na Cademi e atendimento no WhatsApp, na área de membros e nos sites.
2. **Dados e rastreio da jornada:** quiz, checkout Hotmart (compra, carrinho abandonado, PIX), convite e respostas da anamnese, upsell (clicou, comprou) e engajamento na Cademi.
3. **Leadscore e CRM:** classificação A–E a partir das perguntas que já existem, e o CRM com pipeline comercial, jornada, campos e integrações.
4. **Agente SDR e distribuição:** abordagem D+1, roteamento para Thiago e Giovanni.
5. **Inteligência contínua:** RAG com a Marina, testes A/B, ganhos e perdas.

O fim de ano (Natal e Ano-Novo) tem volume baixo e webinários pausados. Ele vira janela de organização, para começar 2027 com o sistema rodando.

## Fases e ordem de execução

São seis fases. A Fase 0 destrava todas as outras, e as Fases 1 e 2 correm em paralelo porque o Suporte depende dos mesmos dados. As datas são uma proposta para levar ao Pedro.

| Fase | Foco | Entregas | Depende de | Janela proposta |
| --- | --- | --- | --- | --- |
| 0 | Alinhamento e acessos | Conversas com Marina, Vitor, Pedro e Jonas; acesso ao banco e aos sistemas atuais; decisão do CRM | Agenda das pessoas | 18 a 23/12 |
| 1 | Agente de Suporte/CS | Acesso entregue após a anamnese (magic link da Cademi); correção das entregas com erro; base de conhecimento; agente no WhatsApp, depois na área de membros e nos sites; página diária de dúvidas para a Marina | Fase 0; call com a Marina | 26/12 a 09/01 |
| 2 | Dados e rastreio da jornada | Eventos do quiz, Hotmart (compra, abandono, PIX), convite e respostas da anamnese, upsell (clique e compra), engajamento na Cademi; identidade por e-mail + telefone; campos padronizados | Fase 0; Vitor | 26/12 a 16/01 |
| 3 | Leadscore e CRM | Score e faixas A–E; CRM com pipeline comercial, jornada, campos, integração com WhatsApp e com o AtoZ do Jonas | Fase 2 | 05 a 23/01 |
| 4 | Agente SDR e distribuição | Templates D+1 por cenário; 3 saídas (checkout, Giovanni, Thiago); regras de oferta; registro de ganho e perda | Fases 1 e 3; preços dos físicos; webinários de volta | 19/01 a 06/02 |
| 5 | Inteligência contínua | RAG diário com a Marina; testes A/B de disparo, X1 e ligação; base de ganhos e perdas; acompanhamento da meta de 5% | Fase 4 em operação | A partir de fevereiro |

Cada fase vira uma sprint no Notion, com a propriedade “Sprint” na base de tarefas do Comercial.

## Fim de ano

A proposta ao Pedro é trocar volume por organização entre 18/12 e 09/01, e começar 2027 com horários, sprints e o sistema rodando.

- **O que para ou desacelera:** geração de volume para o Comercial e novas campanhas de disparo.
- **O que continua:** Suporte às alunas que compram, sem perder a entrega do acesso.
- **O que se constrói:** agente de Suporte/CS, rastreio da jornada, documentação dos dados, campos e tags, leadscore e configuração do CRM.
- **O que se treina:** o agente SDR, com scripts do Thiago e do Giovanni e conversas reais, para rodar assim que os webinários voltarem.
- **Se o Pedro quiser tocar outras iniciativas agora:** o Comercial segue priorizando o SDR, o CRM, a captação de dados e o mapeamento da jornada.

## Conversas necessárias

Quatro conversas formam a Fase 0. A da Marina e a do Vitor vêm primeiro, porque destravam o Suporte e os dados.

| Com quem | Objetivo | Perguntas-chave |
| --- | --- | --- |
| Marina | Desenhar o agente de Suporte/CS | O que a IA atual erra? Quais temas são proibidos? Como ela quer revisar as dúvidas novas (1h por dia)? Quais áudios e materiais viram base? Quais critérios pesam no leadscore? |
| Vitor | Entender a infra que ele está reorganizando e sincronizar o trabalho | Quais bancos e sistemas existem hoje? Onde ficam quiz, anamnese e compras? Posso ter acesso de leitura? Como o Supabase de clientes será estruturado? O que ele já mudou? |
| Pedro | Aprovar o plano de fim de ano | Topa trocar volume por organização até 09/01? Preços do Thermo Dose e do Dose Vida? Quando os webinários voltam? Quem é o Paulo citado na tarefa de leadscore? |
| Jonas | Integrar com a Aquisição | Como ler o AtoZ Data System? Quais campos ele já grava? Como fica a reativação de leads perdidos na Aquisição pelo SDR? |

## Frentes e chats separados

Cada frente tem um chat próprio no projeto RC - DS Monet e um documento de referência. Este chat fica como central do Comercial.

| Frente | Chat | Documento de referência | Para abrir o chat |
| --- | --- | --- | --- |
| Central do Comercial | Este chat | [Comercial Dose Saudável — Estrutura operacional](https://claude.ai/artifact/4gbwN5eTNxgaCPXjQ4gF3r) | — |
| Agente de Suporte/CS | Novo: “Agente Suporte/CS” | [Agente de Suporte/CS — Especificação](https://claude.ai/artifact/4ZaGiaBVpfhaeRd2r6Z1KJ) | “Vamos construir o agente de Suporte/CS da Dose. Leia a especificação e o doc 07 (acesso na Cademi).” |
| Dados, leadscore e CRM | Novo: “Dados, Leadscore e CRM” | [Dados, leadscore e CRM — Especificação](https://claude.ai/artifact/LfLhhkLEtUeK6A63iBw4sd) | “Vamos documentar os dados da jornada e montar o CRM. Leia a especificação e os docs 09, 12, 37 e 38.” |
| Agente SDR | Novo: “Agente SDR” | Seção de agentes da Estrutura operacional | “Vamos desenhar o agente SDR D+1 da Dose. Leia a Estrutura operacional do Comercial.” |

Regra: nada de Suporte, dados ou SDR é construído aqui. Decisões tomadas nos outros chats voltam para a Estrutura operacional.

## Riscos e pontos a confirmar

O maior risco é construir em cima do que o Vitor está mudando. Por isso a Fase 0 vem antes de qualquer automação.

- **Cademi:** em setembro ela não tinha webhook nem chave de API, e havia 122 entregas com erro e pagamento aprovado. Confirmar o que mudou com a atualização do magic link. Sem eventos da Cademi, o rastreio do engajamento na área de membros fica cego.
- **CRM:** o plano de setembro usava o GHL como mesa do comercial (doc 37). Agora a ideia é um CRM próprio a partir de um repositório open source, o Twenty, alternativa ao Salesforce. Decidir um dos dois antes da Fase 3.
- **WhatsApp:** o chatbot hoje roda no ManyChat ou no Chatwoot. Mapear o que fica em cada um e centralizar junto com o CRM.
- **LGPD:** respostas de quiz e anamnese são dado de saúde. Ficam no banco restrito; o CRM e os vendedores veem só marcadores (faixa, objetivo, score).
- **Duas bases:** o Supabase da monetização e o AtoZ do Jonas. Definir qual é a fonte de cada dado para não duplicar.
- **Leadscore:** já existe uma proposta de faixas A–E (A 80–100, B 65–79, C 45–64, D 25–44, E 0–24). Validar com a Marina em vez de começar do zero.
