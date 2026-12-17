# Dose Comercial (app Twenty)

Modelo do CRM Comercial da Dose Saudável como código. Projeto Dose Saudável, fora da ROI Ventures.

- `modelo/modelo-crm.json` — **única fonte**: objetos, campos, listas, relações, regras e views.
- `scripts/gerar-modelo.mjs` — gera `src/` e `docs/dose-comercial/02-dicionario-crm.md` a partir do modelo.
- `src/` — gerado; não editar à mão.

## Uso

```bash
cd dose-apps/comercial
npm install                                   # dependências do app
npm install -g twenty                         # CLI do Twenty (uma vez)
node scripts/gerar-modelo.mjs                 # depois de editar o modelo
npm run typecheck
twenty auth login --url <url> --name teste    # uma vez por instância (teste e VPS)
twenty remote use teste
twenty app plan                               # mostra o que vai mudar
twenty app apply                              # na primeira vez: twenty app apply --create
```

A rotina completa está em [`docs/dose-comercial/03-rotina-de-atualizacao.md`](../../docs/dose-comercial/03-rotina-de-atualizacao.md).
