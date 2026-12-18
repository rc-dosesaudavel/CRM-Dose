# Agente de Suporte/CS — Especificação

Dec 17, 2026 · @Raphael Ciolette

## Objetivo, canais e escopo

O agente garante que toda aluna que compra receba o acesso, entre na área de membros e tenha suas dúvidas resolvidas. É a prioridade nº 1 do Comercial, a pedido da Marina, para manter a qualidade da entrega antes de aumentar o volume.

**Canais, nesta ordem de implantação:**

1. WhatsApp: o mesmo número de Suporte/CS que envia os acessos. Esse número nunca faz disparo comercial.
2. Área de membros (Cademi).
3. Sites da Dose.

| Faz | Não faz |
| --- | --- |
| Entrega e reenvia o acesso (magic link da Cademi) | Disparo ativo de venda |
| Resolve login, senha, e-mail errado, cartão e pagamento | Orientação clínica individual ou temas de saúde arriscados |
| Responde dúvidas de rotina sobre conteúdo, app, dieta e chás | Responde sem base: o que não está no conteúdo vai para humano |
| Leva a aluna a preencher a anamnese quando falta | Negocia preço ou oferta |
| Depois de resolver, convida para o webinário ou o grupo | Mistura suporte e venda antes de o problema estar resolvido |

**Tom:** o da Marina, direto e sem acolhimento artificial. Sempre usa o histórico da aluna.

## Fluxo de atendimento e gatilhos

O atendimento segue sempre a mesma ordem: resolver, confirmar e só depois colocar a aluna na jornada.

1. Identificar a aluna pelo e-mail e, se não achar, pelo telefone.
2. Ler o histórico: o que comprou, se preencheu a anamnese, se o acesso foi entregue, se já entrou na Cademi.
3. Resolver o problema com o conteúdo da base.
4. Confirmar que ela conseguiu acessar.
5. Só então convidar para o próximo passo (grupo ou webinário).
6. Sem resposta na base, ou tema arriscado: passar para um humano e registrar a dúvida para a Marina.

**Gatilhos proativos (o agente puxa a conversa):**

| Evento | Ação do agente | Prazo |
| --- | --- | --- |
| Compra aprovada e anamnese não preenchida | Convida para a anamnese, explicando que o acesso vem depois dela | A definir |
| Anamnese preenchida | Envia o magic link da Cademi no WhatsApp | Imediato |
| Link enviado e nenhum acesso | Pergunta se conseguiu entrar e oferece ajuda | Faixas de 1h, 3h, 5h e 12h, a validar |
| Entrega com erro na Cademi | Avisa a aluna e aciona humano para reprocessar | Imediato |
| Parou no meio das aulas | Incentiva a continuar | A definir |

## Base de conhecimento e RAG

O agente só responde com o que está no conteúdo da Dose. Cada dúvida nova vira uma resposta aprovada pela Marina, e a base cresce todo dia.

**Fontes iniciais:**

- Conteúdo dos produtos (curso, ebooks, app, dieta, chás, ervas)
- Passo a passo de acesso à Cademi, login, senha e pagamento
- Áudios prontos da Marina que já existem (GHL e outros)
- Histórico de atendimentos do Giovanni no suporte
- Lista de temas proibidos, definida com a Marina

**Ciclo diário:**

1. O agente registra toda pergunta sem resposta na base.
2. Uma página diária reúne as dúvidas novas, agrupadas por tema.
3. A Marina responde no tom dela, por texto ou áudio (cerca de 1h por dia).
4. A resposta aprovada entra na base, e o agente passa a usá-la.

A mesma base serve depois ao agente SDR.

## Dados e métricas

O agente lê o perfil da aluna antes de responder. Sem esses dados, ele atende sem contexto.

| Dado | Fonte | Situação |
| --- | --- | --- |
| Compra (produto, data, status) | Hotmart | Existe no n8n |
| Anamnese preenchida e respostas | Formulário → Supabase | Existe |
| Acesso entregue | Cademi (“Entrega adicionada”) | Sem webhook/API em setembro; confirmar |
| 1º acesso, aulas assistidas, onde parou | Cademi | Idem |
| Conversas anteriores | WhatsApp | Centralizar |

| Métrica | O que mostra |
| --- | --- |
| % de compradoras com acesso entregue | Qualidade da entrega |
| Tempo da compra ao 1º acesso (faixas) | Fricção no acesso |
| % de conversas resolvidas sem humano | Autonomia do agente |
| Dúvidas novas por dia | Lacunas da base |
| Avaliação da aluna ao fim do atendimento | Satisfação |

## Pendências

- [ ] Call com a Marina: o que a IA atual erra, temas proibidos, rotina de revisão, materiais e áudios
- [ ] Confirmar com o Giovanni o envio do magic link da Cademi pelo WhatsApp
- [ ] Verificar se a Cademi já tem webhook ou API (eventos de acesso e de aulas)
- [ ] Reprocessar as entregas com erro na Cademi
- [ ] Definir a plataforma do agente e onde ele roda no WhatsApp, na área de membros e nos sites
- [ ] Definir prazos dos gatilhos proativos
- [ ] Montar a base inicial e a lista de temas proibidos
