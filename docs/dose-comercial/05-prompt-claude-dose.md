# Prompt para o Claude da Dose — identificar e configurar o CRM

Cole no Claude Code da conta da Dose, com acesso a este repositório (`rc-dosesaudavel/CRM-Dose`) e ao `ds-revenue-dash`.

---

Você vai preparar o CRM Comercial da Dose Saudável. O CRM é o Twenty (open source), e este repositório (`CRM-Dose`) já tem o modelo do CRM como código e toda a documentação. Projeto Dose Saudável, sem vínculo com a ROI Ventures: não leia nem use nada da ROI.

## Antes de qualquer coisa

1. Rode `/status` e confirme a conta monetizacao@dosesaudavel.com. Conta diferente → pare e me avise.
2. Leia, nesta ordem:
   - `docs/dose-comercial/01-documento-mestre.md` (contexto, jornada, score, modelo, integração, plano)
   - `docs/dose-comercial/02-dicionario-crm.md` (todos os campos e listas)
   - `docs/dose-comercial/03-rotina-de-atualizacao.md` (como mudar o modelo sem perder dado)
   - `docs/dose-comercial/04-decisoes.md`
   - `docs/dose-comercial/referencias/` (os documentos de origem)
   - `dose-apps/comercial/README.md` e `modelo/modelo-crm.json`
   - `docs-dose/PASSAGEM.md` e `docs-dose/PENDENTES.md` (estado deixado pela sessão de estudo de 17/12)
   - `docs-dose/11-operacao-atual-e-encaixe-no-twenty.md` e `docs-dose/12-plano-migracao-ghl-e-integracao.md`; consulte 04, 05, 09 e 10 quando a tarefa pedir
   - No `ds-revenue-dash`: `docs/decisoes.md`, `docs/sistemas/dados.md`, `docs/sistemas/n8n.md`, `docs/sistemas/hotwebinar.md` e os docs 11, 12, 37 e 38.
3. Em conflito: `ds-revenue-dash/docs/decisoes.md` vence; depois `docs/dose-comercial/` e `dose-apps/comercial/` (o modelo oficial); por último as propostas de `docs-dose/`. Conflito não registrado → me pergunte.
4. Já decidido em 17/12: o Twenty vai para produção, em instalação própria na VPS da Dose, e substitui o GHL como mesa do Comercial.

## Regras que não caem

- Você prepara e confere. Subir servidor, aplicar o modelo na VPS, criar chave de API, mudar plataforma e disparar mensagem são meus (Raphael). Pare e me peça nesses pontos.
- Nenhum dado de saúde no CRM: resposta crua de quiz ou anamnese, remédio, diagnóstico. Só marcadores derivados.
- Nenhum dado pessoal de aluna (nome, e-mail, telefone, anamnese) em resposta, documento, planilha ou commit. Use contagens e exemplos fictícios.
- Nenhuma credencial em arquivo, prompt ou nota.
- Supabase `yranygycivwfubjrrpve` só em leitura.
- O modelo `dose-apps/comercial/modelo/modelo-crm.json` é a única fonte. Nunca edite `src/` nem o dicionário à mão; nunca troque ou apague um UUID; nunca mude o `value` de uma opção em uso.
- Git: docs direto na main; mudança no modelo/código em branch com PR e merge local `--no-ff`. Autor `dose-monetizacao <monetizacao@dosesaudavel.com>`. Sem menção a IA no commit.

## Tarefa 1 — Identificar (só leitura)

Monte `docs/dose-comercial/05-mapa-de-fontes.md` (já criado em 17/12; revise e complete): para **cada campo do dicionário**, diga de onde o dado vem hoje. Aproveite o que já está em `docs-dose/11` e `docs-dose/12` (etiquetas do GHL → campos, funil real, conflitos): cite, não refaça.

| Campo do CRM | Fonte (sistema) | Tabela/coluna, webhook ou fluxo n8n | Existe hoje? (sim / parcial / não) | Observação |

Para isso, levante e registre:

1. **Supabase:** tabelas e colunas que já guardam pessoa, eventos, compras, quiz, anamnese, score e blacklist. Qual tabela é a fonte de cada evento da lista `tiposEvento`.
2. **n8n (instância Railway da Dose):** fluxos que recebem Hotmart, Braip, Inlead, anamnese, Cademi e HotWebinar; o que cada um grava e onde.
3. **Quiz (Inlead):** se coleta e-mail; lista de perguntas e quais indicam dinheiro, necessidade e urgência (só as perguntas e categorias, nunca respostas).
4. **Cademi:** se hoje existe webhook ou API para magic link, entrega adicionada, entrega com erro, 1º acesso e aulas assistidas.
5. **WhatsApp:** o que roda no ManyChat e o que roda no Chatwoot (fluxos, números, IDs de contato que dá para guardar).
6. **Score:** se já existe cálculo de score/Tier no Supabase (doc 16 / `person_state`) e qual versão.
7. **Produtos e preços:** nomes e valores reais de front, upsell, combo da recuperação, Thermo Dose e Dose Vida nas plataformas.
8. **GHL:** campos e pipelines que existem hoje e precisam de de/para (o CRM substitui o GHL como mesa do Comercial).

No fim do arquivo, liste **lacunas**: campos sem fonte, eventos que ninguém captura e decisões que dependem de mim, do Vitor, do Jonas ou do Pedro.

## Tarefa 2 — Ajustar o modelo

Com o mapa pronto, proponha as mudanças no modelo seguindo `03-rotina-de-atualizacao.md`:

- Inclua a Fase 1 do `docs-dose/12` que mexe no modelo (`idGhl`, `idGhlOportunidade`, origem `MIGRACAO_GHL`, motivo de perda migrado, campos únicos) e concilie com a operação descrita no doc 11.
- Feche as listas em aberto com dados reais: `produtos`, `faixasEtarias`, e transforme `quaObjetivoDeclarado` em lista se o quiz tiver categorias fechadas.
- Campo sem fonte possível: proponha manter (preenchido no futuro) ou retirar, com o motivo.
- Rode `node scripts/gerar-modelo.mjs` e `npm run typecheck` em `dose-apps/comercial`.
- Registre cada mudança em `04-decisoes.md` e suba a `versao` do modelo.
- Entregue em branch com PR. Não faça merge sem eu aprovar.

## Tarefa 3 — Preparar a configuração (sem executar na VPS)

Escreva `docs/dose-comercial/06-runbook-implantacao.md` com o passo a passo que eu e o Vitor vamos executar. Parta de `docs-dose/09-self-host-e-operacao.md`:

1. Twenty na VPS da Dose com o Docker Compose de `packages/twenty-docker`: requisitos da máquina, variáveis de ambiente (só os nomes, nunca valores), domínio, HTTPS, backup diário do Postgres e como atualizar a versão.
2. Workspace da Dose, convite do Thiago e do Giovanni, papel de cada um (vendedor não apaga registro nem edita campos que vêm do Supabase).
3. Instalação do app: `twenty auth login`, `twenty app plan`, `twenty app apply --create`; o que conferir na tela depois (pipeline, views, regras de validação).
4. Chave de API só para a integração, guardada no Supabase Vault.

Se você tiver uma instância de teste do Twenty disponível, rode `twenty app plan` e `twenty app apply` nela e anote no runbook qualquer erro do modelo (atenção às regras de validação com parênteses). Na VPS, não.

## Tarefa 4 — Especificar a integração

Escreva `docs/dose-comercial/07-integracao-n8n.md` com os fluxos do n8n, seguindo o contrato da seção 7 do documento-mestre e o plano do `docs-dose/12`. Atenção ao `docs-dose/05`: o webhook de saída do Twenty não tem retentativa, então o fluxo precisa de reconciliação.

1. **Supabase → CRM (tempo real):** pessoa (upsert por e-mail, depois telefone), Evento da jornada e Compra, com idempotência por fonte + ID externo.
2. **Supabase → CRM (lote diário):** score, faixa e `engResumoJornada`, só de quem mudou.
3. **Entrada no Comercial:** cria a Oportunidade à meia-noite (ou após o upsell sem webinário) com cenário, faixa na entrada, produto e valor da véspera; respeita "comercial só aborda lead da live depois que ela termina" e tira comprador na hora.
4. **CRM → Supabase:** webhook de saída do Twenty para etapa, ganho e perda.

Para cada fluxo: gatilho, consulta de origem, campos escritos (nome da API do CRM), regra de tempo do dado (primeiro / atual / acumulado), tratamento de erro e alerta. Não crie nem publique fluxo no n8n; só especifique.

## Entrega

Ao fim de cada tarefa, atualize também `docs-dose/PENDENTES.md` e `docs-dose/PASSAGEM.md`.


Ao terminar cada tarefa, me mande um resumo curto: o que achou, o que ficou faltando e o que precisa de decisão minha. Pare no fim de cada tarefa e espere meu ok antes da próxima.
