# CRM Dose Saudável

Este repositório é o CRM do Comercial da **Dose Saudável**: o [Twenty](https://github.com/twentyhq/twenty) (CRM open source) na **versão 2.74.0**, mais o modelo e a documentação da Dose. Ele vai substituir o GHL como mesa do Comercial.

> **Licença:** o Twenty é distribuído sob AGPL-3.0 (veja [LICENSE](LICENSE)). Se o CRM for oferecido pela internet a pessoas de fora da empresa, as alterações no código precisam ficar disponíveis para elas.

## Onde está cada coisa

| O quê | Onde |
| --- | --- |
| Modelo oficial do Comercial (jornada, leadscore, decisões) | [docs/dose-comercial/](docs/dose-comercial/) |
| Campos e listas do CRM | [docs/dose-comercial/02-dicionario-crm.md](docs/dose-comercial/02-dicionario-crm.md) |
| Funis (pipelines), ganho e perda | [docs-dose/03-pipelines-ganho-perda.md](docs-dose/03-pipelines-ganho-perda.md) e [docs-dose/11-operacao-atual-e-encaixe-no-twenty.md](docs-dose/11-operacao-atual-e-encaixe-no-twenty.md) |
| Registro de decisões | [docs/dose-comercial/04-decisoes.md](docs/dose-comercial/04-decisoes.md) |
| Integração com o n8n | [docs/dose-comercial/07-integracao-n8n.md](docs/dose-comercial/07-integracao-n8n.md) |
| Deploy na VPS (passo a passo) | [docs/dose-comercial/06-runbook-implantacao.md](docs/dose-comercial/06-runbook-implantacao.md) |
| Variáveis de ambiente, backup e upgrade | [docs-dose/09-self-host-e-operacao.md](docs-dose/09-self-host-e-operacao.md) |
| App com o modelo do Comercial (código) | [dose-apps/comercial/](dose-apps/comercial/) |
| Estudo do Twenty (API, webhooks, MCP, workflows) | [docs-dose/](docs-dose/) |
| Pendências abertas | [docs-dose/PENDENTES.md](docs-dose/PENDENTES.md) |
| Código do Twenty | [packages/](packages/) |

Quando houver conflito, o modelo em `docs/dose-comercial/` e `dose-apps/comercial/` vence as propostas de `docs-dose/`. Uma conta ou agente novo deve começar por [docs-dose/PASSAGEM.md](docs-dose/PASSAGEM.md).

## Onde o CRM roda

| Parte | Onde | Situação |
| --- | --- | --- |
| Front (`twenty-front`) | Cloudflare Workers, a partir da `main` ([wrangler.jsonc](wrangler.jsonc)) | No ar em https://crm-dose.raphael-306.workers.dev |
| Servidor, worker, PostgreSQL e Redis | VPS própria com Docker Compose | Aguardando VPS e domínio |

Enquanto o servidor não existe, o front publicado abre mas não tem API para conversar.

## Como rodar localmente

Pré-requisitos: Node.js 26 (versão em [.nvmrc](.nvmrc)), Yarn 4 via `corepack enable`, e Docker com Docker Compose (ou PostgreSQL 16 e Redis instalados na máquina).

```bash
corepack enable
yarn install

# Sobe Postgres e Redis, cria os bancos e os arquivos .env
bash packages/twenty-utils/setup-dev-env.sh

# Inicia front, servidor e worker
yarn start
```

O CRM abre em http://localhost:3001 e a API responde em http://localhost:3000.

```bash
bash packages/twenty-utils/setup-dev-env.sh --down    # para Postgres e Redis
bash packages/twenty-utils/setup-dev-env.sh --reset   # apaga os dados locais e recomeça
```

As variáveis ficam em `packages/twenty-server/.env` e `packages/twenty-front/.env`, criados a partir dos `.env.example`. Nunca envie esses arquivos ao repositório.

## Regras do repositório

- Configuração feita pela tela do CRM (campo, etapa de funil, automação) não fica no código: registre no dicionário ou nas decisões em `docs/dose-comercial/` no mesmo dia.
- Código entra por branch e pull request. Fora de `docs-dose/`, `docs/` e `dose-apps/`, só se mexe no código do Twenty com uma tarefa específica para isso.
- Nada de credenciais, `.env` real ou dados de leads e alunas nos arquivos.
- Regras de código do Twenty: [CLAUDE.md](CLAUDE.md), [AGENTS.md](AGENTS.md) e [DESIGN.md](DESIGN.md).

## Links

- Twenty no GitHub: https://github.com/twentyhq/twenty
- Documentação oficial do Twenty: https://docs.twenty.com
