# Registro de decisões do CRM Comercial

A mais nova fica no topo. Cada linha diz o que mudou no modelo, por quê e quem decidiu.

| Data | Decisão | Por quê | Quem | Versão do modelo |
|---|---|---|---|---|
| 17/12/2026 | Campos únicos para carga idempotente: `person.idSupabase`, `eventoJornada.idExterno` (formato `FONTE:id`), `compra.idTransacao`; o gerador passa a emitir `isUnique` | Sem campo único o upsert não funciona e evento ou compra podem duplicar (docs-dose/12 §3) | Raphael (pedido de 17/12); merge aguarda aprovação do PR | 0.2.0 |
| 17/12/2026 | Campos novos `person.idGhl`, `opportunity.idGhlOportunidade` (únicos) e origem `MIGRACAO_GHL` | Migração reexecutável e conferência GHL × CRM na convivência | Raphael (pedido de 17/12); merge aguarda aprovação do PR | 0.2.0 |
| 17/12/2026 | Modelo conciliado com a operação de 15/12: produtos (acompanhamento 90D R$ 397 e R$ 127, 30D, consulta individual, Super Combo, Ritual, Fórmula de Manipulados), cenários de entrada (front 23h, área de membros TD/DV, consulta, pós-webinário, Super Combo, Direct, pós-suporte), etapa `LINK_ENVIADO`, gateway Assiny, etapa de venda Suporte | Sem isso as oportunidades reais ficam como `OUTRO` e sem cenário (docs-dose/12 §3 item 6; zip de 15/12) | Raphael (pedido de 17/12); merge aguarda aprovação do PR | 0.2.0 |
| 17/12/2026 | Datas e motivos do funil real: `comValoresEnviadosEm`, `comLinkEnviadoEm`, `comDataPrometida`, `comMotivoGanho`; motivos de perda `JA_E_CLIENTE`, `SAUDE_SEM_OFERTA` e `NAO_REGISTRADO` (só migração) | Medem "compra em até 1 dia depois do preço", substituem o lembrete de data e cumprem a reunião de 15/12 (motivo de ganho e de perda). `NAO_REGISTRADO` é a proposta para a decisão D1; troca por `SEM_RESPOSTA` se o Raphael preferir | Proposta; Raphael confirma no PR | 0.2.0 |
| 17/12/2026 | Modelo inicial: Pessoa, Oportunidade, Evento da jornada e Compra; 74 campos; pipeline de 6 etapas; 3 regras de validação; 4 views | Consolidar o que foi definido no chat "Projeto comercial Dose Saudável" e nos docs 37/38 | Raphael | 0.1.0 |
| 17/12/2026 | CRM é o Twenty (este repo), numa instância própria; vai subir na VPS da Dose | Substitui o plano de setembro de usar o GHL como mesa do Comercial | Raphael | — |
| 17/12/2026 | Etapas do pipeline como fato da lead (Nova → Contatada → Conectada → Proposta recebida → Ganha/Perdida) | Dicionário 38 vale sobre o doc 37 | Raphael | 0.1.0 |
| 17/12/2026 | Score = Fit + Engajamento (no lugar de Fit + Intenção do doc 38) | Alinha com o que foi combinado no chat de dezembro | Raphael | 0.1.0 |
| 17/12/2026 | Lista de produtos atualizada para a oferta atual (front R$ 37, upsell, combo, Thermo Dose, Dose Vida) | A lista de setembro é anterior aos produtos físicos | Raphael | 0.1.0 |
| 17/12/2026 | E-mail é a chave da lead; telefone casa duplicados | Já decidido no Comercial | Raphael | — |
| 17/12/2026 | Dado de saúde fica fora do CRM; só marcadores derivados | LGPD | Raphael | — |
