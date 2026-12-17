# 02 — Modelo de dados: objetos, contatos, campos personalizados, tags e leads

> Base: código deste repositório (Twenty). Caminhos relativos à raiz `CRM-Dose/`.
> Siglas: `TSA` = `packages/twenty-server/src/engine/workspace-manager/twenty-standard-application/utils` · `MM` = `packages/twenty-server/src/engine/metadata-modules`.

## 1. Como o Twenty pensa os dados

Tudo é **metadado**. Cada objeto (Person, Company, Opportunity ou um objeto que você criar) é uma linha em `objectMetadata`. Cada campo é uma linha em `fieldMetadata`. O servidor gera as tabelas no Postgres (um schema por workspace) e as APIs REST e GraphQL a partir desses metadados. Por isso, **criar um campo na tela já cria o campo na API**, sem deploy.

Há dois lugares no código:

| Camada | Onde | Para que serve |
|---|---|---|
| Entidades TypeScript | `packages/twenty-server/src/modules/<modulo>/standard-objects/*.workspace-entity.ts` | Tipagem usada pelo servidor |
| **Metadados reais (fonte da verdade)** | `TSA/field-metadata/compute-<objeto>-standard-flat-field-metadata.util.ts` | Tipo, label, opções e default de cada campo padrão |
| Classe base | `packages/twenty-server/src/engine/twenty-orm/base.workspace-entity.ts` | `id`, `createdAt`, `updatedAt`, `deletedAt` |

**Campos de sistema de todo objeto:** `id`, `createdAt`, `updatedAt`, `deletedAt` (soft delete), `createdBy` e `updatedBy` (tipo ACTOR: usuário, API, workflow…), `position` (ordem manual, inclusive no Kanban) e `searchVector` (busca). Doc: `packages/twenty-docs/developers/extend/apps/data/system-fields.mdx`.

## 2. Objetos padrão

### Person — contato
Fonte: `TSA/field-metadata/compute-person-standard-flat-field-metadata.util.ts`

| Campo | Tipo | Observação |
|---|---|---|
| `name` | FULL_NAME | `firstName` + `lastName` |
| `emails` | EMAILS | `primaryEmail` + `additionalEmails` |
| `phones` | PHONES | primário + adicionais, com código do país (`phone` TEXT está deprecated) |
| `jobTitle` | TEXT | |
| `linkedinLink` | LINKS | |
| `avatarFile` | FILES | `avatarUrl` está deprecated |
| `company` | RELATION → Company | |
| `pointOfContactForOpportunities` | relação inversa de Opportunity | |

Também tem relações com tarefas, notas, anexos, e-mails, eventos de calendário, chamadas, timeline e listas de campanha.

> **Atenção:** o Person padrão **não tem `city`**. `whatsapp`, `intro`, `workPreference` e `performanceRating` só existem nos *seeds* de desenvolvimento (`.../dev-seeder/metadata/custom-fields/constants/person-custom-field-seeds.constant.ts`). Num workspace novo, eles precisam ser criados como campos personalizados.

### Company — empresa
Fonte: `TSA/field-metadata/compute-company-standard-flat-field-metadata.util.ts`. Campos: `name`, `domainName` (LINKS), `address` (ADDRESS), `linkedinLink`, `annualRevenue` (CURRENCY), `accountOwner` (→ WorkspaceMember), mais as relações `people` e `opportunities`. `employees` e `tagline` são apenas seeds de dev.

### Opportunity — negócio
Fonte: `TSA/field-metadata/compute-opportunity-standard-flat-field-metadata.util.ts`. Campos: `name`, `amount` (CURRENCY = `amountMicros` + `currencyCode`), `closeDate` (DATE_TIME), `stage` (SELECT obrigatório, default `NEW`), `pointOfContact` (→ Person), `company` (→ Company), `owner` (→ WorkspaceMember). O campo `probability` está deprecated. Veja pipeline e ganho/perda em [03-pipelines-ganho-perda.md](03-pipelines-ganho-perda.md).

> **Moeda em micros:** `amountMicros = valor × 1.000.000`. R$ 1.997,00 → `amountMicros: 1997000000`, `currencyCode: "BRL"`.

### Outros objetos padrão
- **Task**: `title`, `bodyV2` (RICH_TEXT), `dueAt`, `status` (TODO, IN_PROGRESS, DONE) e `assignee`. Liga-se a qualquer registro pelo objeto de junção TaskTarget.
- **Note**: `title` e corpo rico. Liga-se pelo NoteTarget.
- **WorkspaceMember**: o usuário interno (vendedor, gestor).
- **TimelineActivity**: histórico automático de criação, edição e vínculo, com o diff em `properties`. Geração em `packages/twenty-server/src/modules/timeline/jobs/upsert-timeline-activity-from-internal-event.job.ts`.
- **Attachment**: arquivos ligados a Person, Company, Opportunity etc.
- Também existem objetos de e-mail, calendário, chamadas, dashboards, campanhas de e-mail (message-campaign, message-list, short-link), blocklist e workflow-run.

## 3. Campos personalizados

### Tipos disponíveis
Enum `packages/twenty-shared/src/types/FieldMetadataType.ts`:

| Tipo | Uso típico |
|---|---|
| TEXT, RICH_TEXT | texto curto e texto formatado |
| NUMBER, NUMERIC | números (NUMERIC é decimal de precisão) |
| CURRENCY | valores em dinheiro (micros + código da moeda) |
| BOOLEAN | sim/não |
| DATE, DATE_TIME | datas |
| SELECT | uma opção (estágio, origem, status) |
| MULTI_SELECT | várias opções (**tags**, interesses) |
| RATING | nota de 1 a 5 (temperatura do lead) |
| EMAILS, PHONES, LINKS, ADDRESS, FULL_NAME | tipos compostos |
| FILES | arquivos |
| ARRAY | lista livre de textos |
| RAW_JSON | dados brutos (payload de integração) |
| RELATION, MORPH_RELATION | ligação entre objetos (MORPH = polimórfica) |
| UUID, ACTOR, POSITION, TS_VECTOR | sistema (normalmente não se cria à mão) |

A tabela para o usuário, com exemplos, está em `packages/twenty-docs/user-guide/data-model/capabilities/fields.mdx`.

### Quatro formas de criar campos e objetos
1. **Pela tela:** Settings → Data Model → objeto → **+ New Field**. Docs: `user-guide/data-model/how-tos/create-custom-fields.mdx` e `create-custom-objects.mdx`.
2. **GraphQL de metadados** (`/metadata`): mutations `createOneField`, `updateOneField`, `deleteOneField`, `createOneObject` etc. Resolvers em `MM/field-metadata/field-metadata.resolver.ts` e `MM/object-metadata/object-metadata.resolver.ts`.
3. **REST de metadados:** `GET/POST /rest/metadata/fields`, `PATCH/DELETE /rest/metadata/fields/:id` e o mesmo para `/rest/metadata/objects`. Controllers em `MM/field-metadata/controllers/` e `MM/object-metadata/controllers/`.
4. **Como código (twenty-sdk):** `defineObject`, `defineField`, `defineView` e `defineRole` (`packages/twenty-sdk/src/sdk/define/`). É a forma **versionável**, recomendada para nós, porque o modelo vive no Git e pode ser recriado em qualquer workspace. Exemplo completo: `packages/twenty-apps/internal/real-estate/src/`.

### Regras importantes
Fonte: `user-guide/data-model/how-tos/data-model-faq.mdx` e `developers/extend/apps/data/objects.mdx`.
- **O tipo de um campo não muda depois de criado.** Para trocar, crie um campo novo e migre os dados.
- Não existe opção "obrigatório". Usa-se uma **regra de validação** (`not isEmpty(field)`), documentada em `user-guide/data-model/capabilities/validation-rules.mdx`.
- Objetos padrão só podem ser **desativados**, não excluídos.
- O `value` de uma opção de SELECT é a chave usada pela API (ex.: `WON`). O `label` pode mudar à vontade; o `value` não deve mudar depois que integrações dependem dele.
- Cores válidas para opções: red, ruby, crimson, tomato, orange, amber, yellow, lime, grass, green, jade, mint, turquoise, cyan, sky, blue, iris, violet, purple, plum, pink, bronze, gold, brown, gray.
- **Campos de fórmula** existem (ex.: `sum(deals.amount.amountMicros, deals.stage == 'WON')`), documentados em `developers/extend/apps/data/objects.mdx`.

## 4. Tags

**O Twenty não tem objeto nem conceito nativo de tag.** As ocorrências de "tag" no código (`modules/messaging-webhooks`) são de provedores de e-mail. Há três modelagens possíveis:

| Opção | Quando usar | Prós | Contras |
|---|---|---|---|
| **MULTI_SELECT** `tags` | Lista de tags controlada (até algumas dezenas) | Filtra, agrupa, tem cor, API simples (`["WEBINAR_JAN","COMPRADOR"]`) | Tag nova exige editar o campo (pela tela ou pela API de metadados) |
| ARRAY `tags` | Tags livres vindas de integração | Aceita qualquer texto | Sem cor e sem lista fechada; filtro mais fraco |
| Objeto **Tag** + junção N:N | Muitas tags com atributos próprios (data, origem, dono) | Fica igual ao GHL e ao HubSpot | Mais trabalho de modelagem e de API |

Doc da junção N:N: `user-guide/data-model/how-tos/create-many-to-many-relations.mdx`. **Recomendação para a DOSE:** MULTI_SELECT para tags de segmentação, e um SELECT separado para origem e estágio. Não misture estágio com tag.

## 5. Leads

**Não existe objeto Lead.** A doc (`user-guide/data-model/overview.mdx`) diz que People cobre "contacts, leads, partners". Há três padrões:

1. **SELECT em Person** (`lifecycleStage`: LEAD → MQL → SQL → CLIENTE). É o mais simples e o recomendado. O app de exemplo faz o mesmo com `personType` em `packages/twenty-apps/internal/real-estate/src/fields/person-type.field.ts`.
2. **Kanban de qualificação** em Person, agrupado por esse SELECT.
3. **Objeto personalizado Lead**, convertido em Person e Opportunity por um workflow. Só vale a pena se o volume de lead frio for enorme e você não quiser poluir os contatos.

## 6. Views, filtros, favoritos e soft delete

- **View** (`MM/view/entities/view.entity.ts`): os tipos são TABLE, KANBAN, CALENDAR e LIST (`packages/twenty-shared/src/types/ViewType.ts`). As views guardam filtros (`MM/view-filter/`, com grupos E/OU em `MM/view-filter-group/`), ordenação (`MM/view-sort/`) e colunas (`MM/view-field/`).
- **Favoritos** são `NavigationMenuItem` pessoais (`MM/navigation-menu-item/`).
- **Exclusão:** `deleteOne/Many` faz soft delete (vai para a lixeira), `restoreOne/Many` restaura, e `destroyOne/Many` apaga de vez. As permissões separam *soft delete* de *destroy*.

## 7. Permissões

- **Role** (`MM/role/role.entity.ts`): flags globais (ler, criar, editar, soft delete e destroy de todos os objetos; alterar settings; usar ferramentas). Uma role pode ser atribuída a usuários, **API keys**, agentes de IA e apps.
- **Por objeto:** `MM/object-permission/object-permission.entity.ts`.
- **Por campo:** `MM/object-permission/field-permission/field-permission.entity.ts`. Use para esconder dados sensíveis, como a anamnese.
- **Por linha:** `MM/row-level-permission-predicate/`. Exemplo: o vendedor só vê os próprios negócios.
- **Doc:** `packages/twenty-docs/user-guide/permissions-access/capabilities/permissions.mdx`.

> **LGPD (regra DOSE):** dados sensíveis, como anamnese e saúde, devem ficar em campos com **permissão de campo restrita** e nunca devem ir para o payload de webhooks usados por ferramentas de terceiros sem necessidade.
