# docs-dose — Base de conhecimento do CRM (Twenty) para a DOSE

Documentação interna, em português, produzida a partir do **código e da documentação deste repositório** (Twenty 2.74.0). O objetivo é capacitar a equipe e **qualquer conta ou agente Claude** a montar e operar uma estrutura de CRM completa: contatos, leads, campos personalizados, tags, pipelines, ganho e perda, API, webhooks, MCP e integrações.

> Esta pasta é nossa. O resto do repositório é o código original do Twenty: **não edite** nada fora de `docs-dose/` sem uma tarefa específica para isso (código vai em branch + PR, conforme `../CLAUDE.md` da DOSE).

## Índice
| # | Arquivo | Conteúdo |
|---|---|---|
| 01 | [01-visao-geral-e-glossario.md](01-visao-geral-e-glossario.md) | O que é o Twenty, arquitetura, glossário (conceito de CRM → onde fica) |
| 02 | [02-modelo-de-dados.md](02-modelo-de-dados.md) | Objetos padrão, contatos, campos personalizados, **tags**, **leads**, views, permissões |
| 03 | [03-pipelines-ganho-perda.md](03-pipelines-ganho-perda.md) | Pipelines (Kanban), vários pipelines, **ganho e perdido**, métricas |
| 04 | [04-api-rest-graphql.md](04-api-rest-graphql.md) | REST e GraphQL, API de metadados, API keys, OAuth, filtros, upsert, limites |
| 05 | [05-webhooks.md](05-webhooks.md) | Webhooks de saída (eventos, payload real, HMAC, **sem retentativa**) e de entrada |
| 06 | [06-mcp-e-ia.md](06-mcp-e-ia.md) | O servidor MCP do Twenty, como conectar o Claude, modos e recursos de IA |
| 07 | [07-integracoes-nativas-e-apps.md](07-integracoes-nativas-e-apps.md) | E-mail e calendário, campanhas, Zapier, n8n, apps oficiais, **SDK de apps** |
| 08 | [08-workflows.md](08-workflows.md) | Gatilhos, ações, receitas comerciais, workflow nativo × n8n |
| 09 | [09-self-host-e-operacao.md](09-self-host-e-operacao.md) | Docker, variáveis, backup, upgrade, dev local, importação e exportação, mapa dos pacotes |
| 10 | [10-blueprint-crm-dose.md](10-blueprint-crm-dose.md) | **Proposta** de estrutura profissional (campos, pipelines, roles, automações) |
| 11 | [11-operacao-atual-e-encaixe-no-twenty.md](11-operacao-atual-e-encaixe-no-twenty.md) | Operação real da DOSE em 15/12/2026, das 429 etiquetas para campos, **blueprint ajustado ao funil real**, riscos e conflitos |
| 12 | [12-plano-migracao-ghl-e-integracao.md](12-plano-migracao-ghl-e-integracao.md) | **Plano**: base do GHL e do Supabase no Twenty, ajustes no modelo, carga, fluxos n8n e corte do GHL |
| — | [PASSAGEM.md](PASSAGEM.md) | **Ponto de partida de outra conta:** estado, próxima tarefa e decisões |
| — | [PENDENTES.md](PENDENTES.md) | Decisões abertas e próximos estudos |

**Ordem de leitura sugerida:** 01 → 02 → 03 → 10 → 11 → 12. O modelo oficial do CRM fica em `../docs/dose-comercial/` e `../dose-apps/comercial/`, e as decisões de lá vencem as propostas daqui. Leia 04 a 08 quando for integrar, e 09 quando for instalar.

## Protocolo para outra conta ou agente Claude continuar
> **Comece por [PASSAGEM.md](PASSAGEM.md):** o estado atual, o prompt de início, a próxima tarefa passo a passo e as decisões pendentes.

1. **Regras primeiro:** leia `../../REGRA-AGENTES.md` e `../../CLAUDE.md` (workspace DOSE) e `../CLAUDE.md` (regras de código do Twenty). Rode `/status`; a conta esperada é monetizacao@dosesaudavel.com.
2. **Contexto:** leia este README e o [PENDENTES.md](PENDENTES.md). Não releia o repositório inteiro, porque estes docs já apontam o arquivo exato de cada afirmação.
3. **Fonte da verdade:** em caso de dúvida, **o código vence a doc oficial**. Os caminhos citados permitem conferir em segundos (`grep`/`sed -n`). Há divergências conhecidas, marcadas em [05-webhooks.md](05-webhooks.md).
4. **Ao atualizar o Twenty** (novo `git pull` do upstream): confira a versão em `packages/twenty-server/src/engine/core-modules/upgrade/constants/twenty-current-version.constant.ts` e revise os pontos sensíveis listados abaixo.
5. **Ao terminar:** atualize o doc afetado e o `PENDENTES.md`. Docs vão direto na `main`; código vai em branch + PR com merge local `--no-ff`. Autor `dose-monetizacao <monetizacao@dosesaudavel.com>`. Nada de atribuição de IA no commit (o CI do Twenty rejeita).
6. **Nunca:** credenciais, `.env` real, dados de leads ou alunas nestes arquivos. Nada de escrita em plataforma ou CRM, ativação de workflow ou disparo sem o "pode" do Raphael.

### Pontos sensíveis para revisar a cada versão
- As opções padrão do `stage` (`.../field-metadata/compute-opportunity-standard-flat-field-metadata.util.ts`).
- O payload, os cabeçalhos e as retentativas dos webhooks (`packages/twenty-server/src/engine/metadata-modules/webhook/jobs/call-webhook.job.ts`).
- Os limites de taxa (`.../twenty-config/config-variables.ts`).
- O enum de tipos de campo (`packages/twenty-shared/src/types/FieldMetadataType.ts`).
- Os tipos de ação e gatilho de workflow (`packages/twenty-shared/src/workflow/`).
- Os modos e a autenticação do MCP (`packages/twenty-server/src/engine/api/mcp/`).

## Histórico
- **17/12/2026:** primeira versão. Análise completa do repositório (modelo de dados, API, webhooks, MCP, integrações, workflows, instalação própria). Feita em outra conta Claude, por exceção autorizada pelo Raphael; só leitura e docs locais.
- **17/12/2026:** doc 11, a partir das docs de operação comercial e de suporte de 15/12 (mantidas fora do repo, porque têm dados pessoais).
- **17/12/2026:** doc 12 (plano de migração e integração), alinhado ao modelo `dose-apps/comercial` e às decisões de 17/12; doc 11 corrigido (o e-mail é a chave).
- **17/12/2026:** PASSAGEM.md criado para a próxima conta continuar sozinha.
