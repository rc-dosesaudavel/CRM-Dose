# 06 — MCP e recursos de IA

## 1. O Twenty é um servidor MCP

- **Endpoint:** `POST {SERVER_URL}/mcp` (Streamable HTTP; responde em SSE quando o `Accept` pede `text/event-stream`).
- **Código:** `packages/twenty-server/src/engine/api/mcp/` (controller `controllers/mcp-core.controller.ts`).
- **Doc:** `packages/twenty-docs/user-guide/ai/capabilities/mcp.mdx`.
- **Na tela:** Settings → AI → MCP mostra o trecho de configuração pronto.

### Autenticação
O guard fica em `guards/mcp-auth.guard.ts`.
- **OAuth** (recomendado para uso humano): o cliente descobre sozinho via `/.well-known/oauth-protected-resource/mcp` e vale a permissão **do usuário**.
- **API key**: cabeçalho `Authorization: Bearer <chave>` e vale a permissão **da role da chave**. Use para agentes automáticos, com uma role de **leitura** sempre que possível.
- Em instalação própria, `SERVER_URL` **precisa ser a URL pública**, porque os metadados de OAuth derivam dela.

### Conectar
Claude Code:
```bash
claude mcp add --transport http twenty-dose https://SEU_DOMINIO/mcp
```
JSON genérico (Claude Desktop, Cursor e outros):
```json
{ "mcpServers": { "twenty": { "type": "streamable-http", "url": "https://SEU_DOMINIO/mcp" } } }
```
Com API key, acrescente `"headers": {"Authorization": "Bearer ..."}`. A chave fica no arquivo de configuração local, **nunca** no repositório.

### Modos de ferramentas (`?mode=`)
| Modo | O que expõe | Quando usar |
|---|---|---|
| `generic` (padrão) | Ferramentas fixas: `find_records`, `create_records`, `update_record(s)`, `upsert_records`, `delete/restore/destroy/merge_records`, `search_records`, `group_records`, `get_workspace_schema`, `list_fields`, `create_fields`, além de workflows, views, dashboards, webhooks e roles | Agente genérico; menos ferramentas no contexto |
| `direct` | Uma ferramenta por objeto e operação (`find_many_people`, `create_one_opportunity`…) | Agente focado em poucos objetos |
| `meta` | `get_tool_catalog`, `learn_tools` e `execute_tool` (descoberta preguiçosa) | Workspace grande; economiza tokens |

Ficam fora do MCP: `code_interpreter`, `http_request` e as ferramentas de navegação.

### Skills prontas
- `packages/twenty-agent-skills/skills/use-twenty-mcp`: configuração e formatação de resultados. Cada nome de registro vira link `{origem}/object/{objeto}/{id}`.
- `packages/twenty-claude-skills/skills/twenty-record-presentation`: apresenta registros de forma legível.
- Instalação: `npx skills add https://github.com/twentyhq/twenty/tree/agent-skills --skill use-twenty-mcp`.

> **Regras DOSE para agentes via MCP:** agente prepara e confere; escrita em massa, merge e destroy só com o "pode" do Raphael. Nunca coloque dado pessoal de lead em resposta, nota ou planilha. Use uma role com **permissão de campo** que esconda campos sensíveis.

## 2. O Twenty como cliente de MCPs externos
- A entidade `mcp-server` (`packages/twenty-server/src/engine/metadata-modules/mcp-server/`) registra MCPs externos usados pelos agentes internos.
- Workflows têm a ação `MCP_TOOL` (`modules/workflow/workflow-executor/workflow-actions/mcp-tool`).
- `defineMcpServer` no SDK está em **beta**.

## 3. IA dentro do CRM
- **Código:** `packages/twenty-server/src/engine/metadata-modules/ai/` (ai-agent, ai-chat, ai-generate-text em `/rest/ai`, ai-models, ai-billing).
- **No workflow:** as ações `AI_AGENT` (agente com ferramentas) e `CLASSIFY` (classificar texto em categorias, ex.: a intenção de um e-mail).
- **Agentes e skills como código:** `defineAgent` e `defineSkill` (alfa), em `packages/twenty-docs/developers/extend/apps/logic/skills-and-agents.mdx`.
- **Doc do usuário:** `packages/twenty-docs/user-guide/ai/`, cobrindo chatbot, permissões da IA, Twenty no Slack e notificações.
- **Custos:** IA, workflows e agentes consomem **créditos** (`user-guide/billing/`). Em instalação própria, você configura o provedor e a chave de modelo nas configurações de IA.
- **Prompt caching:** se a IA interna ou um logic function chamar a Claude API, siga a skill `cache-de-prompt` (regra do workspace DOSE).
