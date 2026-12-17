# CRM Dose Saudável

Este repositório guarda o CRM da **Dose Saudável**: o código que roda o sistema, a documentação de como ele está configurado (funis, campos, integrações) e o registro de como ele é publicado.

O CRM é baseado no [Twenty](https://github.com/twentyhq/twenty), um CRM open source, na **versão 2.74.0**. A cópia foi importada em dezembro de 2026 e, por enquanto, não tem nenhuma alteração de código feita pela Dose Saudável.

> **Licença:** o Twenty é distribuído sob AGPL-3.0 (veja [LICENSE](LICENSE)). Se o CRM for oferecido a pessoas de fora da empresa pela internet, qualquer alteração no código precisa ser disponibilizada a elas.

## Onde está cada coisa

| O quê | Onde |
| --- | --- |
| Funis de venda (pipelines, etapas e regras de passagem) | [docs-dose-saudavel/funis.md](docs-dose-saudavel/funis.md) |
| Objetos e campos personalizados | [docs-dose-saudavel/campos.md](docs-dose-saudavel/campos.md) |
| Publicação (deploy), ambientes e variáveis | [docs-dose-saudavel/configuracao-e-deploy.md](docs-dose-saudavel/configuracao-e-deploy.md) |
| Integrações (n8n, disparos, anúncios etc.) | [docs-dose-saudavel/integracoes.md](docs-dose-saudavel/integracoes.md) |
| Código do Twenty | [packages/](packages/) |
| Guia técnico do Twenty (comandos, regras de código) | [CLAUDE.md](CLAUDE.md), [AGENTS.md](AGENTS.md), [DESIGN.md](DESIGN.md) |

A documentação própria da Dose Saudável fica em `docs-dose-saudavel/`, separada de `packages/twenty-docs/` (a documentação original do Twenty), para não se misturar quando o Twenty for atualizado.

## Como rodar localmente

### Pré-requisitos

- Node.js **26.5.1 ou mais novo** (exigido em `package.json`)
- Yarn 4 via Corepack: `corepack enable`
- Docker com Docker Compose (para subir PostgreSQL 16 e Redis), ou PostgreSQL 16 e Redis instalados na máquina

### Atenção: arquivos que faltam na cópia

Se o [PR 3](https://github.com/rc-dosesaudavel/CRM-Dose/pull/3) ainda não tiver entrado: a importação não trouxe os arquivos ocultos da raiz do Twenty (`.gitignore`, `.yarnrc.yml`, `.yarn/`, `.nvmrc`, `.github/`). Sem `.gitignore`, o `node_modules/` e os arquivos `.env` podem acabar sendo enviados ao repositório por engano, e o `yarn install` pode se comportar diferente do esperado. Enquanto esses arquivos não forem restaurados a partir da tag `v2.74.0` do Twenty, confira o `git status` antes de cada commit.

### Passo a passo

```bash
# 1. Instalar dependências
corepack enable
yarn install

# 2. Subir Postgres e Redis, criar os bancos e os arquivos .env
bash packages/twenty-utils/setup-dev-env.sh

# 3. Iniciar front, servidor e worker
yarn start
```

Depois disso, o CRM abre em http://localhost:3001 e a API em http://localhost:3000.

Comandos úteis:

```bash
bash packages/twenty-utils/setup-dev-env.sh --down    # parar Postgres e Redis
bash packages/twenty-utils/setup-dev-env.sh --reset   # apagar os dados locais e recomeçar
npx nx database:reset twenty-server                   # recriar o banco do zero
```

As variáveis de ambiente ficam em `packages/twenty-server/.env` e `packages/twenty-front/.env`, criados a partir dos `.env.example`. Nunca envie esses arquivos ao repositório.

## Publicação

O CRM ainda não está publicado. O plano é rodar servidor, worker, PostgreSQL e Redis com Docker Compose num VPS próprio; o front pode ficar na Vercel, que só serve a parte estática. Os detalhes ficam no guia de deploy.

## Como trabalhar neste repositório

- Mudanças de configuração feitas pela tela do CRM (novos campos, etapas de funil, automações) não ficam no código. Registre-as em `docs-dose-saudavel/` no mesmo dia, para que a documentação continue sendo a fonte confiável.
- Mudanças de código entram por pull request, nunca direto na `main`.
- Para atualizar a versão do Twenty, anote no guia de deploy a versão de origem, a de destino e o que mudou.

## Links

- Twenty no GitHub: https://github.com/twentyhq/twenty
- Documentação oficial do Twenty: https://docs.twenty.com
