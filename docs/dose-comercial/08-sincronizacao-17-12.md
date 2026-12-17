# Sincronização do zip "DOSE SAUDÁVEL - COMERCIAL" com a infraestrutura (17/12/2026)

O zip trouxe a documentação do Comercial e do Suporte (retrato de 15/12), o mapa da jornada, o backlog e as tarefas do Notion. Este documento registra o que foi conferido contra o n8n, o Supabase e este repositório, o que mudou depois de 15/12 e o que precisa de decisão. Nada foi alterado no n8n, no GHL, no Chatwoot nem no Supabase.

## 1. O que entrou no repositório

| Arquivo do zip | Onde ficou | Observação |
|---|---|---|
| DOCUMENTACAO-COMERCIAL-15-12att.md | [referencias/documentacao-comercial-15-12.md](referencias/documentacao-comercial-15-12.md) | Nomes de quatro leads trocados por datas; endereço da dash trocado por descrição |
| DOCUMENTACAO-SUPORTE-15-12att.md | [referencias/documentacao-suporte-15-12.md](referencias/documentacao-suporte-15-12.md) | Sem dados de clientes |
| Mapa da jornada comercial Dose.html | [referencias/mapa-da-jornada-comercial.html](referencias/mapa-da-jornada-comercial.html) | Igual ao original |
| BACKLOG - INFRA x COMERCIAL | [referencias/backlog-infra-comercial.md](referencias/backlog-infra-comercial.md) | Igual ao original |
| Onboarding Comercial (Notion) | [referencias/onboarding-comercial-notion.md](referencias/onboarding-comercial-notion.md) | Igual ao original |
| 4 especificações (Agente CS, Plano, Mapa Marina, Dados e leadscore) | já estavam em `referencias/` | Iguais; a de Dados difere só em "(confirmar se é o Twenty)", já resolvido em 04-decisoes |
| Tarefas do Notion (reunião de 15/12) | resumo na seção 5 | CSVs do Notion não copiados (tarefas de outras áreas) |
| PDFs das bases de conhecimento e comandos dos agentes | não copiados | Conteúdo de produto e prompts; ficam no Drive. O CRM não usa |

## 2. n8n (conferido em 17/12, por volta das 21h)

- Os **63 fluxos citados pelo ID** na documentação do Comercial existem no n8n. Total hoje: 113 fluxos, 93 ligados.
- Os desligados batem com o documento: guardião das leads (GHL), vigia do comercial antigo, entrada automática pela frase, follow-ups antigos do GHL, "link enviado sem pagamento", Instagram Consulta, KPI Funis/Consulta "dados da dash".
- **Mudou depois de 15/12:**
  - O follow-up "viu o preço e sumiu" não está mais travado no dia 15/12. Agora é "Retomada da 1ª oferta" em 2 passos (1 h depois do preço; no dia seguinte, caminho mais acessível), todo dia das 8h às 21h30, só caixa 4.
  - Fluxos novos de 17/12: "Planilha de vendas, reembolso em vermelho" e três "EM USO" (conversas recentes, proxy do Chatwoot a21c, proxy de áudio em teste).
  - Editados em 17/12: robô de propostas, disparo 23h Front, envio de modelo (3 números), eventos Conectado/Proposta, vendas → dash/planilha/GHL, Hotmart Comercial → 90D, lembrete de link, link de pagamento.
- **Risco encontrado:** alguns fluxos guardam no próprio código uma chave fixa e listas com primeiro nome e sintomas de leads (ex.: a retomada da 1ª oferta). Isso contraria a regra de credencial só nas credenciais do n8n e mantém dado de saúde fora do banco restrito. Sugestão: mover a chave para credencial e a lista para uma Data Table, e limpar depois do uso.

## 3. Supabase e GHL

- Supabase da monetização (`yranygycivwfubjrrpve`): sem mudança desde o [mapa de fontes](05-mapa-de-fontes.md). As vendas atuais ficam no "Dose Saudável Vendas", bloqueado desde 14/12; o n8n contorna com consulta direta ao Postgres (fluxo "Vendas, consulta direta Postgres").
- GHL: esta sessão não tem conector do GHL. Pelo documento e pelos fluxos, desde 15/12 o GHL só recebe contatos, etiquetas e pipelines (fluxo de vendas e disparo 23h Front). A conversa comercial está no Chatwoot, caixa 4 "Comercial BM04".

## 4. Onde o zip diverge dos documentos deste repositório

Com o ok do Raphael (17/12, "pode atualizar tudo"), o documento-mestre foi atualizado com estes fatos e o modelo 0.2.0 (PR 6) passou a cobri-los.

| Documento-mestre diz | O zip (15/12) e o n8n mostram |
|---|---|
| WhatsApp: "ManyChat ou Chatwoot, a decidir" | Comercial só no Chatwoot, caixa 4, desde 15/12 13h15. ManyChat segue só no Direct do Instagram e na fila 23h |
| Upsell R$ 99 no fim da anamnese | O suporte trata um upsell de R$ 97, opcional (a Fórmula de Manipulados custa R$ 97). Confirmar o valor do upsell |
| Combo da recuperação R$ 197 ou 297 | Super Combo R$ 197 (de R$ 297); downsell acompanhamento 30 dias R$ 147 |
| Pitch do webinário R$ 697 a R$ 997 | Ofertas vigentes: Thermo/Dose Vida 6 meses R$ 697, 3 meses R$ 397, 1 mês R$ 197; consulta individual R$ 1.497 / 1.297 / 997 (Assiny); acompanhamento 90D R$ 397, degrau R$ 127; Ritual dos Chás R$ 37 no Instagram; Black R$ 497 encerrada |
| Pipeline do CRM em 5 etapas | Hoje a etapa vive em pastas e etiquetas do Chatwoot (valores enviados → link de pagamento → pagamento efetuado) e em pipelines do GHL |
| Suporte entrega o magic link quando a anamnese é preenchida | Login automático da Cademi ligado desde 11/12 em suporte, 90D, Direct e comercial |

## 5. Decisões da reunião de 15/12 (tarefas do Notion)

- Meta: 80% a 90% do processo comercial feito por IA; conversão do Comercial de 5% (hoje cerca de 1%).
- Distribuição de leads: começar igual entre vendedores e ajustar pela conversão. Lead sem interação por 48 h passa de etapa sozinho; quem está conversando fica com o vendedor.
- Número de suporte separado dos números de disparo, com contingência para os disparos.
- Leadscore: primeiro a mecânica, critérios depois com a Marina; usar motivos de ganho e de perda.
- Motivos de perda e ganho devem sair da gravação ou de um roteiro curto, não da anotação livre do vendedor.
- Base de dúvidas novas com página diária para a Marina responder (cerca de 1 h por dia).
- Testes A/B de disparo e de script precisam registrar qual versão gerou cada resultado.

## 6. O que isso mudou nas tarefas seguintes

- **Tarefa 2 (modelo 0.2.0, PR 6):** incluídos etiqueta ou etapa vinda do Chatwoot, motivo de ganho além do de perda, versão do script/disparo (A/B), marcador de compradora do 90D e lista de produtos com os preços da seção 4.
- **Tarefa 4 ([07-integracao-n8n.md](07-integracao-n8n.md)):** a fonte de conversa é o Chatwoot (caixas 4 do comercial e a21c do suporte), não o GHL; o lead score continua parado em 18/10.

## 7. Precisa do Raphael

1. ~~Documento-mestre com os fatos da seção 4~~: feito em 17/12. Falta o Pedro confirmar o valor do upsell (R$ 97 ou R$ 99).
2. Decidir se as chaves e listas fixas no código dos fluxos devem ir para credenciais e Data Tables (é mudança no n8n, fica com você).
3. As decisões já pedidas no [mapa de fontes](05-mapa-de-fontes.md) seguem abertas (banco de vendas a ler, acesso ao ds-revenue-dash, hora de entrada no Comercial).
