# Pendentes — CRM-Dose (Twenty)

Atualize esta lista ao terminar cada tarefa. Formato: `- [ ] item — contexto — dono`.

## Decisões do Raphael
- [x] Usar o Twenty em produção — decidido em 17/12: sim, substitui o GHL como mesa do Comercial
- [x] Nuvem ou instalação própria — decidido em 17/12: instalação própria na VPS da Dose
- [ ] Aprovar o blueprint ([10-blueprint-crm-dose.md](10-blueprint-crm-dose.md)) e registrar em `ds-revenue-dash/docs/decisoes.md` — Raphael
- [ ] Qual conta Claude mantém este repo? A REGRA-AGENTES exige monetizacao@dosesaudavel.com; a análise de 17/12/2026 foi feita em outra conta, por exceção autorizada — Raphael

- [ ] Escolher entre o blueprint do doc 10 e o ajustado do doc 11 §5 (estágios e fluxos do funil real) — Raphael
- [ ] Resolver os 6 conflitos listados no doc 11 §8 (promessa de quilos, gravidez, número em dois Chatwoots, infra canônica, nomes de leads nas docs, qual Supabase) — Raphael

- [x] Fase 1 do doc 12 (parte técnica e conciliação com a operação de 15/12) — modelo 0.2.0 no PR 6, gerado e com typecheck ok, 17/12
- [ ] Aprovar e fazer merge do PR 6 (modelo 0.2.0) — Raphael
- [ ] D1: oportunidade perdida no GHL sem motivo → `NAO_REGISTRADO` (proposto no PR 6) ou `SEM_RESPOSTA` — Raphael
- [ ] Confirmar o valor do upsell (R$ 97 no suporte × R$ 99 no desenho) — Pedro
- [ ] Tirar dos fluxos n8n a chave fixa e as listas com nome e sintoma de leads no código (ex.: retomada da 1ª oferta) — Raphael
- [x] Versionar `docs/dose-comercial/` e `dose-apps/` — feito em 17/12 (merge `02395847`)
- [ ] VPS e domínio do Twenty — Vitor (passo a passo em `docs/dose-comercial/06-runbook-implantacao.md`)

## Estudo ainda não feito
- [ ] Analisar o app `packages/twenty-apps/public/whatsapp` (canal de inbox) — relevante para a régua via WhatsApp
- [ ] Validar o payload real de webhook com uma chamada de teste (a doc oficial diverge do código; veja [05](05-webhooks.md))
- [ ] Conferir os nomes exatos dos subcampos de PHONES e EMAILS no OpenAPI de um workspace real
- [ ] Ler `packages/twenty-docs/developers/extend/apps/logic/connections.mdx` e `background-jobs.mdx` em detalhe
- [ ] Verificar os planos e preços atuais da nuvem (row-level, validation rules e roles personalizadas para API keys são do plano Organization)

## Próximas entregas possíveis
- [x] App `twenty-sdk` com o modelo — feito em `dose-apps/comercial` (modelo 0.1.0); próximos passos no prompt `docs/dose-comercial/05-prompt-claude-dose.md`
- [x] Especificação dos fluxos n8n ↔ CRM — `docs/dose-comercial/07-integracao-n8n.md`, 17/12 (nenhum fluxo criado)
- [ ] Tabela de destino no Supabase para o webhook de saída do CRM — Vitor
- [x] Docs da operação de 15/12 no repo, sem nomes de leads — `docs/dose-comercial/referencias/` e `08-sincronizacao-17-12.md`, 17/12
- [ ] Ambiente local de teste (Docker Compose) para validar o blueprint sem tocar em produção
