# Passagem — CRM da DOSE (Twenty): estado e próximas tarefas

> **Para a próxima conta ou agente Claude.** Este arquivo basta para continuar sem a conversa original.
> Última atualização: **17/12/2026, noite** (Tarefas 1 a 4 do roteiro entregues; modelo 0.2.0 no PR 7). Atualize este arquivo ao terminar cada tarefa.

## Prompt para começar uma sessão nova
Cole isto na sessão nova, aberta em `~/GitHub/DOSE/CRM-Dose`:

> Leia `docs-dose/PASSAGEM.md` e siga o "Antes de qualquer tarefa". Depois continue a partir da "Próxima tarefa", me mostrando o plano antes de mexer em arquivo.

## Antes de qualquer tarefa
1. Rode `/status`. A conta esperada é **monetizacao@dosesaudavel.com**. Se for outra, **pare e avise o Raphael**. A sessão de 17/12 rodou em outra conta só por exceção (leitura e docs).
2. Leia, nesta ordem:
   - `~/GitHub/DOSE/REGRA-AGENTES.md` e `~/GitHub/DOSE/CLAUDE.md` (regras do workspace);
   - `CRM-Dose/CLAUDE.md` (regras de código do Twenty);
   - este arquivo;
   - `docs-dose/README.md`.
3. Leia **o que a tarefa pedir**, e não o repositório inteiro. Os docs apontam o arquivo exato de cada afirmação.

## Regras que valem sempre (resumo; os originais vencem)
- **O agente prepara e confere.** Ficam com o Raphael:
  - `twenty app apply` em qualquer instância;
  - carga de dados;
  - ligar ou desligar fluxo n8n;
  - escrita no GHL, no Chatwoot ou no Supabase;
  - push.
- **Git:**
  - docs vão direto na `main`;
  - código e modelo vão em **branch + PR**, com merge local `--no-ff` (merge por API ou MCP é proibido);
  - autor `dose-monetizacao <monetizacao@dosesaudavel.com>`;
  - **sem** trailer de IA (`Co-Authored-By` com @anthropic.com) e **sem** "Generated with Claude Code": o CI do Twenty rejeita.
- **LGPD:** nada de nome, telefone ou e-mail de lead ou aluna, nem dado de saúde, em doc, commit, relatório ou resposta. Arquivos extraídos com dados pessoais ficam **fora do git** e são apagados depois de usados.
- **Credenciais:** nunca em arquivo, prompt ou chat. Tokens do GHL e do Supabase são lidos do Vault ou das credenciais do n8n.
- **Não editar** nada fora de `docs-dose/`, `docs/dose-comercial/` e `dose-apps/` sem uma tarefa que peça isso. O resto é o código original do Twenty.

## Mapa: onde está cada coisa
| O quê | Onde | Situação no git |
|---|---|---|
| Estudo do Twenty (docs 01–10), operação atual (11), plano de migração (12), pendências e esta passagem | `CRM-Dose/docs-dose/` | Commitado na `main` |
| **Modelo oficial do CRM**: documento-mestre, dicionário, rotina de atualização, decisões | `CRM-Dose/docs/dose-comercial/` | Commitado (merge `02395847`, 17/12) |
| **App do modelo**: `modelo/modelo-crm.json` (única fonte), `scripts/gerar-modelo.mjs`, `src/` gerado | `CRM-Dose/dose-apps/comercial/` | Commitado (merge `02395847`); `node_modules` não instalado; **falta `.oxlintrc.json`**, que o script `lint` usa |
| Doc do GHL (subconta, API, `ghl_field_map`, pipelines, ressalvas) | `~/GitHub/DOSE/ds-revenue-dash/docs/sistemas/ghl.md` | Outro repo (só leitura daqui) |
| Decisões gerais da DOSE | `~/GitHub/DOSE/ds-revenue-dash/docs/decisoes.md` | Outro repo |
| Docs da operação de 15/12 (comercial e suporte), mapa da jornada, backlog e tarefas do Notion | `docs/dose-comercial/referencias/` (cópias **sem** nomes de leads) e `docs/dose-comercial/08-sincronizacao-17-12.md` | Commitado na `main` (17/12) |

**Hierarquia em conflito:**
1. `docs/dose-comercial/04-decisoes.md` e o modelo;
2. `ds-revenue-dash/docs/decisoes.md`;
3. `docs-dose/12`, depois `11`, depois `10`;
4. código do Twenty × doc oficial do Twenty: **o código vence**.

Conflito sem registro: perguntar ao Raphael.

## O que já foi feito (17/12/2026)
- Estudo completo do Twenty 2.74.0 (docs 01–09): modelo de dados, pipelines, ganho e perda, API, webhooks, MCP, workflows e instalação própria. Os 71 caminhos citados foram conferidos.
- Doc 11: a operação real de 15/12, o mapa das 429 etiquetas, os riscos e **6 conflitos** nas docs da operação, à espera do Raphael.
- Doc 12: plano em 5 fases para levar a base do GHL e do Supabase ao Twenty e montar os fluxos integrados.
- Fatos conferidos no código, que sustentam o plano:
  - `emails` da Person nasce **único** (`compute-person-standard-flat-field-metadata.util.ts`), então o upsert por e-mail é nativo. `phones` não é único;
  - o SDK aceita `isUnique` em campo TEXT (`packages/twenty-sdk/src/sdk/define/fields/__tests__/define-field.spec.ts`, linha 249) e recusa em RELATION e FILES;
  - o webhook do Twenty não reenvia e descarta o que passar de 60 por minuto (`call-webhook.job.ts`). A reconciliação diária é obrigatória;
  - limite da API: 100 requisições por minuto por workspace; `/rest/batch` com até 200 registros e `?upsert=true`.
- Commits na `main`: `9345061a` (docs 01–10), `9b133276` (doc 11) `09a80be7` (doc 12 e esta passagem) e o merge `02395847` (modelo 0.1.0 versionado sem alteração, branch `chore/modelo-crm-0.1.0`). **Nenhum push.**


### Sessão da noite de 17/12 (conta monetizacao@)
- Tarefa 1: `docs/dose-comercial/05-mapa-de-fontes.md`.
- Zip do Comercial conferido contra n8n (63 fluxos citados existem), Supabase e repo: `docs/dose-comercial/08-sincronizacao-17-12.md`; documento-mestre atualizado com a operação de 15/12 (ok do Raphael).
- Tarefa 2: modelo **0.2.0** no PR 7 (branch `claude/project-thread-glpkpe`): gerador emite `isUnique`; 5 campos únicos; `idGhl`, `idGhlOportunidade`, `MIGRACAO_GHL`; produtos, cenários, etapa `LINK_ENVIADO`, Assiny, datas do funil e motivo de ganho. Gerador e typecheck ok. Mesclado pelo Raphael em 17/12 (PR 7). **Sem apply em nenhuma instância.**
- Tarefa 3: `docs/dose-comercial/06-runbook-implantacao.md` (nada executado na VPS; sem instância de teste nesta sessão).
- Tarefa 4: `docs/dose-comercial/07-integracao-n8n.md` (nenhum fluxo criado).

## Próxima tarefa: Fase 2 (teste local)
A Fase 1 abaixo já foi feita (modelo 0.2.0, PR 7); fica como registro.

### (Feito) Fase 1, parte técnica
Objetivo: deixar o modelo pronto para carga idempotente. É **código**, então vai em branch e PR.

### Pré-passos
1. O modelo 0.1.0 já está versionado (merge `02395847`), então o diff da Fase 1 sai limpo.
2. `git checkout -b feat/modelo-0.2-carga-idempotente`.
3. `cd dose-apps/comercial && npm install`.
4. Se for rodar `npm run lint`, criar antes um `.oxlintrc.json` mínimo, porque o arquivo não existe.

### Itens
1. **O gerador repassa campo único.** Em `scripts/gerar-modelo.mjs`, no laço `for (const field of model.campos)` (perto da linha 165, onde monta `extra`), acrescentar:
   ```js
   if (field.unico) extra.push('  isUnique: true,');
   ```
   Hoje o gerador não emite `isUnique`, e **nenhum** campo do modelo é único.
2. **Marcar `"unico": true` no modelo** em:
   - `person.idSupabase`;
   - `eventoJornada.idExterno` (no campo `regra`, registrar o formato `FONTE:id`, ex.: `HOTMART:HP123`, porque a unicidade no Twenty é por campo);
   - `compra.idTransacao`.
3. **Campos novos** (deixar `universalIdentifier` de fora; o gerador cria):
   - `person.idGhl`: TEXT, único, categoria Identificação, tempo `primeiro`, escreve `n8n`, regra "id do contato no GHL; usado na migração e na convivência";
   - `opportunity.idGhlOportunidade`: TEXT, único, mesma lógica.
4. **`listas.origensEscrita`:** acrescentar `MIGRACAO_GHL` (label "Migração do GHL").
5. Rodar `node scripts/gerar-modelo.mjs` e depois `npm run typecheck`.
6. Subir `versao` para `0.2.0` e atualizar `atualizadoEm` no modelo.
7. Registrar a mudança em `docs/dose-comercial/04-decisoes.md`, no topo, com "Quem" = Raphael **só depois do OK dele**. Até lá, marcar como "proposta".
8. Commit na branch e PR (ou merge local `--no-ff`, se o Raphael pedir). **Não** fazer apply em nenhuma instância.

**Pronto quando:** o gerador rodou sem erro, o typecheck passou, `src/fields/` tem `isUnique: true` nos 5 campos e o dicionário foi regenerado.

## Depois: o que precisa de decisão do Raphael
| # | Decisão | Por que trava | Onde está detalhado |
|---|---|---|---|
| D1 | Oportunidade perdida no GHL **sem motivo**: valor `NAO_REGISTRADO` só para a migração, ou importar como `SEM_RESPOSTA`? | A regra `perda-exige-motivo` recusa a carga | Doc 12 §3, item 5 |
| D2 | **Conciliar o modelo com a operação de 15/12**: produtos (acompanhamento de 90 dias R$ 397/127, de 30 dias, consulta individual, Super Combo, Ritual) e cenários de entrada (front 23h, área de membros, Instagram, pós-suporte) | As oportunidades migradas ficariam como produto `OUTRO` e sem cenário | Doc 12 §3, item 6; doc 11 §5 |
| D3 | Os 6 conflitos das docs de operação (promessa de quilos, Thermo na gravidez, mesmo número em dois Chatwoots, infra canônica desatualizada, nomes de leads nas docs, qual é o "Supabase de vendas") | Afetam as regras dos robôs e a fonte da carga | Doc 11 §8 |
| D4 | VPS e domínio do Twenty (com o Vitor) | Sem isso não há produção | Doc 12 §7 |

## Depois disso: Fases 2 a 5 (resumo; o detalhe está no doc 12)
2. **Teste:**
   - Twenty local por `packages/twenty-docker/docker-compose.yml`, com `TAG` fixa;
   - `twenty auth login --name teste` e `twenty app apply --create`;
   - API keys `integ-n8n` e `migracao-ghl`;
   - teste de upsert duplo (precisa sair um registro só).
3. **Extração, só leitura e na conta da DOSE:**
   - GHL API v2: pipelines, usuários, oportunidades, contatos sem `id_sb_person`, tags e campos. Conferir os endpoints na doc do GHL, porque não foram testados;
   - rodar de madrugada, porque o limite de 200 mil chamadas por dia é compartilhado com o robô;
   - **não usar** o fluxo "[GHL] Console da API" para ler: ele executa a `ghl_limpeza_lote`;
   - Supabase pelo MCP `supabase-monetizacao`, só leitura.
4. **Transformação e carga no teste:**
   - usar o de/para de etapas do doc 12 §6;
   - ordem: membros → pessoas (Supabase, depois só-GHL) → compras e eventos → oportunidades;
   - conferir contagens, Ganho × planilha e 20 amostras, e rodar duas vezes sem duplicar.
5. **Produção:**
   - apply na VPS e a mesma carga (Raphael);
   - 6 fluxos n8n em rascunho: Supabase → CRM, vendas, entrada no Comercial, Chatwoot → CRM, webhook CRM → Supabase com HMAC, reconciliação diária;
   - 1 a 2 semanas em convivência com o GHL e depois o corte.

## Ao terminar uma tarefa
1. Atualizar esta passagem: "O que já foi feito", "Próxima tarefa" e a data no topo.
2. Atualizar `PENDENTES.md` e o doc afetado.
3. Commit seguindo as regras de git acima. Push só com o "pode" do Raphael.
4. Resumo final ao Raphael: o que mudou, o que **não** foi verificado e qual é a próxima decisão dele.
