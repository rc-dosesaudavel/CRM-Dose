# Pendentes — CRM-Dose (Twenty)

Atualize esta lista ao terminar cada tarefa. Formato: `- [ ] item — contexto — dono`.

## Decisões do Raphael
- [x] Usar o Twenty em produção — decidido em 17/12: sim, substitui o GHL como mesa do Comercial
- [x] Nuvem ou instalação própria — decidido em 17/12: instalação própria na VPS da Dose
- [ ] Aprovar o blueprint ([10-blueprint-crm-dose.md](10-blueprint-crm-dose.md)) e registrar em `ds-revenue-dash/docs/decisoes.md` — Raphael
- [ ] Qual conta Claude mantém este repo? A REGRA-AGENTES exige monetizacao@dosesaudavel.com; a análise de 17/12/2026 foi feita em outra conta, por exceção autorizada — Raphael

- [ ] Escolher entre o blueprint do doc 10 e o ajustado do doc 11 §5 (estágios e fluxos do funil real) — Raphael
- [ ] Resolver os 6 conflitos listados no doc 11 §8 (promessa de quilos, gravidez, número em dois Chatwoots, infra canônica, nomes de leads nas docs, qual Supabase) — Raphael

- [ ] Fase 1 do doc 12: campos únicos, `idGhl`/`idGhlOportunidade`, `MIGRACAO_GHL`, motivo de perda migrado e conciliação do modelo com a operação de 15/12 — Raphael decide, agente executa
- [x] Versionar `docs/dose-comercial/` e `dose-apps/` — feito em 17/12 (merge `02395847`)
- [ ] VPS e domínio do Twenty — Vitor

## Estudo ainda não feito
- [ ] Analisar o app `packages/twenty-apps/public/whatsapp` (canal de inbox) — relevante para a régua via WhatsApp
- [ ] Validar o payload real de webhook com uma chamada de teste (a doc oficial diverge do código; veja [05](05-webhooks.md))
- [ ] Conferir os nomes exatos dos subcampos de PHONES e EMAILS no OpenAPI de um workspace real
- [ ] Ler `packages/twenty-docs/developers/extend/apps/logic/connections.mdx` e `background-jobs.mdx` em detalhe
- [ ] Verificar os planos e preços atuais da nuvem (row-level, validation rules e roles personalizadas para API keys são do plano Organization)

## Próximas entregas possíveis
- [x] App `twenty-sdk` com o modelo — feito em `dose-apps/comercial` (modelo 0.1.0); próximos passos no prompt `docs/dose-comercial/05-prompt-claude-dose.md`
- [ ] Fluxo n8n de referência: webhook do Twenty → validação HMAC → Supabase, com reconciliação
- [ ] Ambiente local de teste (Docker Compose) para validar o blueprint sem tocar em produção
