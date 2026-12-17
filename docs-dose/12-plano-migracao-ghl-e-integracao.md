# 12 — Plano: base do GHL no Twenty e infraestrutura integrada

> **Plano**, não execução. Toda carga, `apply` em instância e ligação de fluxo é do Raphael ("o agente prepara e confere").
> Escrito em 17/12/2026 a partir de:
> - este repo (Twenty 2.74.0);
> - `docs/dose-comercial/` (documento-mestre e decisões de 17/12);
> - o modelo em `dose-apps/comercial/`;
> - `ds-revenue-dash/docs/sistemas/ghl.md`;
> - as docs de operação de 15/12 (veja o [doc 11](11-operacao-atual-e-encaixe-no-twenty.md)).

## 0. O que já está decidido (e manda neste plano)
Fonte: `docs/dose-comercial/04-decisoes.md`. Em conflito, essas decisões vencem os docs 10 e 11 desta pasta.
- O CRM é o Twenty, numa instância própria na **VPS da Dose**. Ele substitui o GHL como mesa do Comercial.
- **O modelo é código.** `dose-apps/comercial/modelo/modelo-crm.json` é a única fonte. O gerador cria `src/` e o dicionário, e `twenty app apply` instala o modelo.
- **O Supabase da monetização é a fonte da verdade** de pessoa, eventos, score e compras. O CRM é a fonte da verdade só da **ação comercial**.
- **O e-mail é a chave da lead; o telefone casa duplicados.** No Twenty, o `emails` da Person já nasce único (`isUnique: true` em `compute-person-standard-flat-field-metadata.util.ts`), então o upsert por e-mail funciona nativamente. O telefone **não** é único.
- Dado de saúde fica fora do CRM; entram só marcadores derivados.

## 1. A ideia central: o GHL é espelho, não origem
Pelo `ghl.md`, o GHL é **alimentado pelo Supabase**:
- `public.ghl_field_map` e `v_ghl_contact_payload`, em lote;
- a chave-elo `id_sb_person` gravada no contato;
- o telefone E.164 só serve para achar o contato na primeira vez.

Então **não se "migra o GHL"**. Divide-se assim:

| Dado | De onde vem para o Twenty | Por quê |
|---|---|---|
| Pessoa, origem, jornada, score, compras | **Supabase** (o mesmo fluxo n8n que vai alimentar o CRM no dia a dia) | É a origem. Copiar do GHL traria um espelho atrasado |
| Contatos que **só** existem no GHL (sem `id_sb_person`; por exemplo, lead nova que entrou pelo Chatwoot ou pelo formulário Respondi) | **GHL** | Não estão no Supabase |
| Oportunidades: pipeline, etapa, status, responsável, valor, datas | **GHL** | Nasceram lá (ação comercial) |
| Etiquetas aplicadas pelo comercial e pelos robôs (`valores-*`, `link-pagamento`, `pago-*`, `atendimento-manual`…) | **GHL / Chatwoot**, convertidas em campos | Viram estado da oportunidade, não etiqueta |
| Conversas | Ficam no Chatwoot. O CRM guarda só `idChatwoot` | O Twenty não é inbox de WhatsApp |

Efeito prático: a carga inicial de pessoas **é o próprio fluxo de sincronização** rodando em lote. Testa-se a integração de produção e a migração ao mesmo tempo, com o mesmo código.

## 2. Arquitetura alvo
```
Hotmart · Braip · Assiny · Inlead · Cademi · HotWebinar
                │ webhooks (já existem)
                ▼
     Supabase da monetização ── fonte da verdade (score calculado aqui)
                │ n8n: tempo real + lote diário (contrato da §7 do documento-mestre)
                ▼
        Twenty (VPS) ◄── n8n ◄── Chatwoot comercial (evento de conversa → upsert + etapa)
                │ webhook de saída (etapa, ganho, perda) + reconciliação diária via API
                ▼
     Supabase (volta para recalibrar o score e para o BI)

GHL: em convivência, recebe como hoje até o corte (§7); depois, só leitura e arquivamento.
```

## 3. Fase 1 — Ajustes no modelo **antes** de qualquer carga (código: branch + PR)
Achados na revisão do `modelo-crm.json` v0.1.0. Sem estes ajustes a carga não é idempotente ou é recusada.

| # | Ajuste | Por quê |
|---|---|---|
| 1 | Marcar `isUnique: true` em `person.idSupabase`, `eventoJornada.idExterno` e `compra.idTransacao` (o SDK aceita: `twenty-sdk/src/sdk/define/fields/validate-fields.ts`). O gerador precisa repassar a propriedade | Hoje **nenhum** campo do modelo é único. O contrato "evento e compra só entram uma vez" não tem trava no banco, e `?upsert=true` só funciona sobre campo único |
| 2 | `eventoJornada.idExterno` no formato `FONTE:id` (ex.: `HOTMART:HP123`) | O Twenty só tem unicidade por campo. Assim "fonte + ID" vira uma chave só |
| 3 | Campos novos: `person.idGhl` (TEXT, único) e `opportunity.idGhlOportunidade` (TEXT, único) | Deixam a migração reexecutável e permitem a conferência GHL × Twenty durante a convivência |
| 4 | `origensEscrita` + `MIGRACAO_GHL` | Carimba `ctlOrigemEscrita` e permite apagar ou refazer só a carga |
| 5 | `motivosPerda`: decidir o que fazer com oportunidade perdida no GHL **sem motivo** | Uma das 3 regras de validação exige motivo na perda, e a carga seria recusada. Opções: valor `NAO_REGISTRADO` (só para migração) ou importar como `SEM_RESPOSTA` |
| 6 | **Conciliar o modelo com a operação de 15/12** (decisão do Raphael) | O modelo foi desenhado para o funil futuro (quiz → front → upsell → webinário → comercial). A operação atual vende acompanhamento de 90 dias (R$ 397 e R$ 127), acompanhamento de 30 dias, consulta individual (R$ 1.497), Super Combo e Ritual, e tem fluxos de entrada que o modelo não lista (front 23h, área de membros, Instagram, pós-suporte). Sem isso, as oportunidades migradas ficam com `produtos = OUTRO` e sem cenário |

Rotina: `docs/dose-comercial/03-rotina-de-atualizacao.md` (decisão → modelo → `gerar` → typecheck → teste → VPS).

## 4. Fase 2 — Ambiente de teste
1. Twenty local por Docker Compose (`packages/twenty-docker/docker-compose.yml`), com uma `TAG` fixa igual à da VPS ([09](09-self-host-e-operacao.md)).
2. `twenty auth login --name teste` → `twenty app apply --create` com o modelo ajustado.
3. Criar duas API keys, cada uma com role própria:
   - `integ-n8n`: escreve nos objetos do app, sem destroy;
   - `migracao-ghl`: temporária, revogada no fim.
4. Teste mínimo: criar a mesma pessoa duas vezes pelo `/rest/batch/people?upsert=true` e conferir que sai **um** registro.

## 5. Fase 3 — Extração (só leitura)
**Onde rodar:** na conta Claude da DOSE (monetizacao@), com os tokens lidos do Vault. Nunca colar token em prompt ou arquivo. Os arquivos extraídos têm dados pessoais: ficam **fora do git** (VPS ou pasta local protegida) e são apagados depois da conferência.

### GHL (API v2, `services.leadconnectorhq.com`, header `Version: 2021-07-28`)
Confirme os nomes exatos na doc oficial do GHL antes de rodar. Esta lista não foi testada nesta análise.

| O quê | Endpoint provável | Para quê |
|---|---|---|
| Pipelines e etapas | `GET /opportunities/pipelines?locationId=` | Montar o de/para de etapas |
| Usuários | `GET /users/?locationId=` | Responsável → membro do Twenty (Thiago, Giovanni) |
| Oportunidades | `GET /opportunities/search?location_id=&pipeline_id=` (paginado) | Carga das oportunidades |
| Contatos | `POST /contacts/search` (paginado) | Só os **sem** `id_sb_person`, mais as tags dos demais |
| Campos personalizados | `GET /locations/{id}/customFields` | Confere o `ghl_field_map` |
| Tags | `GET /locations/{id}/tags` | Inventário das 429 |

- **Respeitar o limite** de 200 mil chamadas por dia da subconta, que é **compartilhado com o robô em produção**. Extração em horário de baixa (de madrugada, quando o robô não responde) e com pausa entre as páginas.
- Uma lição do `ghl.md`: o "Console da API" executa linhas pendentes de `ghl_limpeza_lote`. **Não usar esse fluxo para ler**; use um fluxo ou script de leitura dedicado.

### Supabase
- `core.persons` e as tabelas de eventos e compras, lidas pelo mesmo SQL ou view que o fluxo de sincronização vai usar (MCP `supabase-monetizacao`, só leitura).
- **Conferir antes** se o "Supabase de vendas" bloqueado em 14/12 é este mesmo projeto ([11 §8](11-operacao-atual-e-encaixe-no-twenty.md)).

## 6. Fase 4 — Transformação e carga em teste
### De/para de etapas (GHL → `comEtapa`)
| GHL | Twenty | Observação |
|---|---|---|
| Novo Lead · Novo Lead A/B · Lead novo · Conversa iniciada | `NOVA` | |
| Em conexão | `CONTATADA` | |
| Conectado | `CONECTADA` | |
| Proposta enviada · ofertas · link | `PROPOSTA_RECEBIDA` | É uma aproximação: o modelo define "a lead abriu ou respondeu à condição" |
| Ganho · Pagamento Realizado · status `won` | `GANHA` | Conferir contra a compra no Supabase (`compra` vinculada) |
| Status `lost` / `abandoned` | `PERDIDA` + motivo (Fase 1, item 5) | |

O pipeline de origem não vira etapa. Ele vai para `comCenarioEntrada` ou para um campo de fluxo (Fase 1, item 6) e para `comFonteRegistro = GHL`.

### Etiquetas → campos
Seguir a tabela do [doc 11 §4](11-operacao-atual-e-encaixe-no-twenty.md), mas com os **nomes do modelo**: preço visto e link enviado vão para `comEngajamento`, compra vai para `prdComprado`, robô parado vai para um campo de controle novo. **O que não couber em campo não migra.** As 429 etiquetas acabam aqui.

### Ordem da carga (lotes de 200, `upsert=true`, carimbo `MIGRACAO_GHL`)
1. Membros: convidar Thiago e Giovanni antes, porque eles viram o "Responsável".
2. Pessoas: pelo fluxo Supabase → Twenty, em modo lote. Depois os contatos só do GHL (busca por e-mail; se não houver, por telefone, nunca os dois — regra 1 do contrato). Contato **sem e-mail nem telefone válido** vai para um relatório, não para o CRM.
3. Compras e eventos (Supabase).
4. Oportunidades (GHL), ligadas à pessoa pelo `idGhl` ou pelo e-mail.

Limite do Twenty: 100 requisições por minuto por workspace, o que dá até cerca de 20 mil registros por minuto em lotes de 200. Na VPS dá para subir `API_RATE_LIMITING_LONG_LIMIT`, se for preciso ([04](04-api-rest-graphql.md)).

### Conferência (critério para ir para a VPS)
- Contagens: pessoas, oportunidades por etapa e por responsável, GHL × Twenty.
- Ganho no GHL × `GANHA` no Twenty × planilha de vendas do mês.
- 20 amostras abertas lado a lado (só o agente confere; nenhum dado pessoal vai para relatório ou chat).
- Rodar a carga **duas vezes** e confirmar que nada duplica.

## 7. Fase 5 — Produção e convivência
1. VPS: Twenty com domínio, HTTPS e backup diário do Postgres (Vitor). `twenty app apply` com o mesmo modelo do teste (Raphael).
2. Carga igual à do teste.
3. **Fluxos n8n contínuos.** Cada um em rascunho, com OK do Raphael para ligar:

| Fluxo | Gatilho | Escreve |
|---|---|---|
| Pessoas e eventos Supabase → CRM | Tempo real + lote diário | Person, Evento da jornada |
| Vendas → CRM | O fluxo de vendas que já existe ganha um ramo novo | Compra; oportunidade aberta → `GANHA`. **Comprador sai da régua na hora** |
| Entrada no Comercial | Meia-noite / fim da live | Oportunidade `NOVA` com cenário, tier e `comValorVespera`. **Só depois que a live termina** |
| Chatwoot → CRM | Evento de conversa da caixa comercial | Upsert da pessoa (fecha a "lead do Chatwoot sem contato") + `CONECTADA` quando ela responde |
| CRM → Supabase | Webhook de saída do Twenty (etapa, ganho, perda) | Tabela de retorno para o score e o BI. Validar o HMAC ([05](05-webhooks.md)) |
| Reconciliação | CRON diário | Compara Supabase × Twenty pela API e corrige. Obrigatória: o webhook do Twenty **não reenvia** e descarta o que passar de 60 por minuto |

4. **Convivência de 1 a 2 semanas:** o GHL continua recebendo como hoje. Comparar todo dia.
5. **Corte:**
   - parar os fluxos `[GHL]` de escrita;
   - os robôs passam a ler a etapa e o fluxo no Twenty, em vez da etiqueta;
   - manter só o que não tem substituto (Hotwebinar Recuperação) até ser migrado;
   - revogar a key `migracao-ghl`.

## 8. Quem faz o quê
| Passo | Agente | Raphael | Vitor |
|---|---|---|---|
| Fase 1 (modelo) | Edita o modelo, roda o gerador e o typecheck, abre o PR | Decide os itens 5 e 6, faz o merge | — |
| Fase 2 (teste) | Sobe o Docker local, faz o apply no teste, testa o upsert | — | — |
| Fase 3 (extração) | Escreve os scripts ou fluxos de leitura e roda **na conta da DOSE** | Autoriza o uso dos tokens | Acesso ao Supabase |
| Fase 4 (carga em teste) | Transforma, carrega e confere | Revisa o relatório de conferência | — |
| Fase 5 (produção) | Prepara os fluxos em rascunho | Faz o apply na VPS, liga os fluxos, decide o corte | VPS, domínio, backup |

## 9. Bloqueios antes de começar
1. **Conta Claude:** a extração e a carga mexem em dados reais e em tokens. Pela REGRA-AGENTES, isso roda na conta monetizacao@. Esta análise foi feita em outra conta, por exceção, só com leitura e docs.
2. **VPS e domínio** do Twenty (Vitor).
3. **Itens 5 e 6 da Fase 1** (motivo de perda migrado e conciliação do modelo com a operação de 15/12).
4. **Versionar `docs/dose-comercial/` e `dose-apps/`:** existem no disco, mas ainda **não estão no git**.
