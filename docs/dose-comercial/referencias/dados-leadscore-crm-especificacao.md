# Dados, leadscore e CRM — Especificação

Dec 17, 2026 · @Raphael Ciolette

## Eventos da jornada

O primeiro trabalho é documentar e capturar cada evento da jornada num só registro por pessoa, com o e-mail como chave e o telefone para casar duplicados. Os dados brutos ficam no Supabase da monetização, conforme os docs 11 e 12 do projeto.

| Etapa | Evento | Fonte | Situação conhecida |
| --- | --- | --- | --- |
| Quiz | Quiz respondido + respostas | Inlead | Webhook existe no n8n |
| Checkout | Compra aprovada, carrinho abandonado, PIX gerado e não pago | Hotmart (e Braip) | Existe no n8n |
| Anamnese | Convite enviado, ficha preenchida, respostas | WhatsApp + formulário → Supabase | Existe |
| Acesso | Magic link enviado, entrega adicionada, entrega com erro | Cademi | A confirmar |
| Upsell | Viu o vídeo, clicou no link, comprou | Checkout do upsell | Parcial |
| Área de membros | 1º acesso, aulas assistidas, onde parou, viu aula ou ebook de produto | Cademi | A confirmar |
| Webinário | Convidada, compareceu, saiu antes do pitch, viu o pitch, clicou no checkout | Plataforma do webinário | Pausado |
| Comercial | Disparo, resposta, vendedor, ganho ou perda com motivo | WhatsApp + CRM | A construir |

Regra de LGPD: respostas de quiz e anamnese são dado de saúde e ficam no banco restrito. O CRM recebe só marcadores derivados: faixa etária, objetivo declarado, score e Tier.

## Leadscore

O projeto já tem uma proposta de score com faixas A–E (docs 09 e 16). O trabalho agora é validar com a Marina e testar contra os compradores reais, não recomeçar.

| Faixa | Pontos | Quem trabalha |
| --- | --- | --- |
| A | 80–100 (renda validada) | Thiago, ligação |
| B | 65–79 | Thiago ou Giovanni |
| C | 45–64 | Giovanni, WhatsApp |
| D | 25–44 | Só agente SDR |
| E | 0–24 | Só agente SDR, ou não trabalhado |

**Duas dimensões somadas:**

- **Fit** (quiz + anamnese): dinheiro pesa mais (renda, já investiu em tratamento, caneta emagrecedora, remédios), depois necessidade e urgência (idade, o que mais incomoda, tentativas).
- **Engajamento** (comportamento): acessou a Cademi, tempo até o 1º acesso, aulas, upsell clicado, webinário assistido, pitch visto, checkout clicado.

**Validação:** cruzar todos os compradores com as respostas de quiz e anamnese para achar o padrão, e recalibrar com os motivos de ganho e perda. Quem só respondeu o quiz e não comprou também recebe score, para o SDR abordar depois.

## CRM

A proposta é construir um CRM próprio a partir de um repositório open source, o Twenty, alternativa ao Salesforce. Isso substitui o plano de setembro de usar o GHL como mesa do comercial (doc 37), e a decisão precisa ser fechada antes da Fase 3.

**Pipeline Comercial (aproveita o desenho do doc 37):**

| Etapa | Entra quando |
| --- | --- |
| Oportunidade recebida | Lead chega com score, produto, histórico e cenário |
| Primeiro contato | SDR ou vendedor tentou contato |
| Conversa ativa | Lead respondeu e há diagnóstico |
| Proposta enviada | Recebeu a condição ou o link |
| Ganho | Compra confirmada pelo checkout |
| Perdido | Motivo obrigatório, que realimenta o score |

**Campos:** identidade (e-mail, telefone, IDs externos), origem e iniciativa, jornada (os 6 campos de múltipla escolha da Estrutura operacional), score e Tier, contexto não clínico, comercial (responsável, tentativas, motivo de perda). O dicionário de setembro (doc 38) é o ponto de partida.

**Integrações:**

| Sistema | Papel |
| --- | --- |
| Supabase da monetização | Registro de eventos, score e Tier |
| API de WhatsApp (hoje no ManyChat ou no Chatwoot) | Centralizar as conversas do SDR, do Suporte e dos vendedores |
| AtoZ Data System (Jonas) | Dados da Aquisição, só leitura |
| Hotmart | Compras, abandonos e PIX |
| Cademi | Acesso e engajamento |

## Ordem de construção

Documentar antes de automatizar: primeiro o mapa dos dados, depois o score e, por último, o CRM.

1. Levantar com o Vitor os bancos e sistemas atuais e pedir acesso de leitura.
2. Inventariar as perguntas do quiz e da anamnese e o que cada uma indica (dinheiro, necessidade, urgência).
3. Documentar cada evento da tabela acima: origem, campo, formato e onde é gravado.
4. Cruzar compradores com respostas para validar os pesos do score.
5. Fechar a decisão do CRM: open source próprio ou GHL.
6. Configurar o pipeline, os campos e as integrações.

**Pendências:**

- [ ] Preparar o Twenty para a Dose (instância própria, separada de outros projetos)
- [ ] Mapear o que roda no ManyChat e o que roda no Chatwoot, e onde centralizar
- [ ] Acesso de leitura ao AtoZ do Jonas
- [ ] Confirmar se o quiz coleta e-mail
- [ ] Validar faixas e pesos do score com a Marina
