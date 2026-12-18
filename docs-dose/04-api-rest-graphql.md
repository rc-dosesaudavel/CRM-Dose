# 04 — APIs (REST e GraphQL), autenticação e limites

> Caminhos a partir de `packages/twenty-server/src/` salvo indicação. Doc oficial: `packages/twenty-docs/developers/extend/api.mdx`.

## 1. Quatro APIs, geradas por workspace

| API | REST | GraphQL | Para quê |
|---|---|---|---|
| **Core** (registros) | `/rest/{objetos}` | `/graphql` | Criar, ler, editar e apagar pessoas, empresas, negócios e objetos personalizados |
| **Metadata** (esquema) | `/rest/metadata/{recurso}` | `/metadata` | Criar objetos, campos, views e webhooks |

- **Não existe uma referência fixa da API.** O esquema é gerado a partir do modelo de dados de cada workspace. Criou o objeto `Matricula`? Na hora surgem `/rest/matriculas` e `createMatricula`.
- **OpenAPI do workspace:** `GET /rest/open-api/core` e `GET /rest/open-api/metadata` (`engine/core-modules/open-api/open-api.controller.ts`). Use para gerar clientes ou importar no Postman ou no n8n.
- **Playground:** Settings → Developers → API → Documentation → escolha Core ou Metadata e REST ou GraphQL → Launch.
- **Lista de caminhos:** o enum `packages/twenty-shared/src/types/ApiPath.ts` reúne `rest`, `graphql`, `metadata`, `mcp`, `open-api`, `webhooks`, `oauth`, `s` (rotas de apps) e `.well-known`.
- **URL base:** na nuvem, `https://api.twenty.com/`; em instalação própria, o `SERVER_URL`.

## 2. Autenticação

### API key (integrações servidor a servidor)
- Criação: Settings → Developers → API → **Create API key**, com Name, **Role** (obrigatório) e Expiration. A chave aparece **uma única vez**.
- Uso: cabeçalho `Authorization: Bearer <API_KEY>`.
- Por dentro, a chave é um JWT (`sub` = workspaceId, `type` = API_KEY). Sem data de validade, vale 100 anos. Fonte: `engine/core-modules/api-key/services/api-key.service.ts`.
- **A chave tem exatamente as permissões da role atribuída.** Crie uma role por integração (ex.: `integ-n8n`, só com leitura e escrita nos objetos necessários). Para escrever na Metadata API, a role precisa da flag **Data model**.
- Também é possível gerar a chave pela linha de comando: `workspace:generate-api-key` (`engine/core-modules/api-key/commands/generate-api-key.command.ts`).

> **Regra DOSE:** chave de API **nunca** vai para nota, prompt, doc ou repositório. Ela fica no cofre de credenciais da ferramenta (credencial do n8n, variável de ambiente).

### OAuth 2.0 (apps de terceiros e MCP)
- Fluxos: authorization code + PKCE, client credentials e registro dinâmico (RFC 7591).
- Endpoints: `/oauth/register`, `/authorize`, `/oauth/token`, `/oauth/revoke`, `/oauth/introspect` e `/.well-known/oauth-authorization-server`.
- Escopos `api` e `profile`. O token vale 30 minutos.
- Doc: `packages/twenty-docs/developers/extend/oauth.mdx`.

## 3. Rotas REST de registros
Controller: `engine/api/rest/core/controllers/rest-api-core.controller.ts`

| Método e rota | Ação |
|---|---|
| `GET /rest/people` | Listar (com filtro, ordenação e paginação) |
| `GET /rest/people/{id}` | Buscar um |
| `POST /rest/people` | Criar um |
| `POST /rest/batch/people` | Criar até **200** de uma vez |
| `POST /rest/batch/people?upsert=true` | **Upsert** em lote (cria ou atualiza pelo campo único) |
| `PATCH /rest/people/{id}` | Atualizar um |
| `PATCH /rest/people?filter=...` | Atualizar vários |
| `DELETE /rest/people/{id}` | Mandar para a lixeira (soft delete) |
| `DELETE /rest/people/{id}?soft_delete=false` | Apagar de vez (destroy); exige a permissão destroy |
| `PATCH /rest/people/restore` | Restaurar |
| `POST /rest/people/duplicates` | Buscar duplicatas |
| `PATCH /rest/people/merge` | Mesclar registros |
| `GET /rest/people/groupBy` | Agregações agrupadas |

### Parâmetros de leitura
Parsers em `engine/api/rest/input-request-parsers/`.
- **Filtro:** `filter=campo[comparador]:valor`.
  - Comparadores: `eq`, `neq`, `in`, `containsAny`, `is`, `gt`, `gte`, `lt`, `lte`, `startsWith`, `endsWith`, `like`, `ilike`.
  - Combinações: `and(...)`, `or(...)` e `not(...)`.
  - Exemplo: `filter=and(stage[eq]:WON,closeDate[gte]:2026-12-01)`.
  - Subcampo: `emails.primaryEmail[eq]:x@y.com`.
- **Ordenação:** `order_by=createdAt[DescNullsLast]`.
- **Paginação:** `limit` (padrão 60, máximo 200). Para avançar, mande o `pageInfo.endCursor` em `starting_after`; para voltar, o cursor em `ending_before`.
- **Relações:** `depth=0|1` (1 traz as relações).
- **Campos:** `fields=id,name,emails`, para reduzir o payload.

### Escrita com relações
Use `companyId: "<uuid>"` ou relações aninhadas: `company: {connect: {where: {...}}}`, `{create: {...}}` ou `{disconnect: true}`. Vale até 5 níveis, tudo numa única transação.

### Exemplo: criar contato com tags (MULTI_SELECT) e telefone
```http
POST /rest/people
Authorization: Bearer $TWENTY_API_KEY
Content-Type: application/json

{
  "name": { "firstName": "Ana", "lastName": "Teste" },
  "emails": { "primaryEmail": "ana@exemplo.com" },
  "phones": { "primaryPhoneNumber": "11999990000", "primaryPhoneCallingCode": "+55", "primaryPhoneCountryCode": "BR" },
  "tags": ["WEBINAR_DEZ", "LEAD_QUENTE"],
  "lifecycleStage": "LEAD"
}
```
`tags` e `lifecycleStage` são campos personalizados (veja [10-blueprint-crm-dose.md](10-blueprint-crm-dose.md)). Os nomes exatos dos subcampos de PHONES e EMAILS devem ser conferidos no OpenAPI do workspace antes de integrar.

### Deduplicação e upsert
- Chaves únicas padrão: Person por **e-mail principal**; Company por **domínio**.
- Para upsert por telefone ou por um ID externo (ex.: o id do lead na Hotmart ou no GHL), crie um campo marcado como **Unique** (ex.: `externalId`).
- Código: `engine/api/common/common-query-runners/common-find-duplicates-query-runner.service.ts` e o `duplicateCriteria` em `engine/metadata-modules/object-metadata/object-metadata.entity.ts`.
- Doc: `packages/twenty-docs/user-guide/data-migration/capabilities/uniqueness-constraints.mdx`.

## 4. API de metadados (criar campos por API)
```http
POST /rest/metadata/fields
{
  "objectMetadataId": "<id do objeto person>",
  "type": "MULTI_SELECT",
  "name": "tags",
  "label": "Tags",
  "options": [
    { "value": "WEBINAR_DEZ", "label": "Webinar Dez", "color": "blue", "position": 0 },
    { "value": "COMPRADOR", "label": "Comprador", "color": "green", "position": 1 }
  ]
}
```
- O `name` é em camelCase e o `value` das opções em UPPER_SNAKE_CASE. Um campo por requisição.
- O `objectMetadataId` sai de `GET /rest/metadata/objects`.
- Recursos REST disponíveis: `objects`, `fields`, `views`, `viewFields`, `viewFilters`, `viewSorts`, `viewGroups`, `pageLayouts`, `webhooks` e `apiKeys`.

## 5. Limites (padrão de instalação própria)
Fonte: `engine/core-modules/twenty-config/config-variables.ts`.

| Variável | Padrão | Efeito |
|---|---|---|
| `API_RATE_LIMITING_SHORT_*` | 100 req / 1 s | pico |
| `API_RATE_LIMITING_LONG_*` | **100 req / 60 s por workspace** | limite efetivo |
| `APPLICATION_API_RATE_LIMITING_*` | 500 / 60 s | apps |
| `WEBHOOK_CALL_RATE_LIMITING_*` | 60 / 60 s | webhooks de saída |

O excesso volta como **429**. Para importar em massa, use o batch (200 registros por chamada) com pausas. Em instalação própria, os limites podem ser ajustados no `.env` ou no Admin Panel.

## 6. Clientes prontos
- **CLI `twenty`** (`packages/twenty-cli`): `twenty auth login --url ...`, `twenty data ...`, `twenty metadata ...` e `twenty api ...`.
- **`twenty-client-sdk`**: cliente TypeScript para Core, Metadata e REST.
- **Zapier:** `packages/twenty-zapier` (veja [07-integracoes-nativas-e-apps.md](07-integracoes-nativas-e-apps.md)).
