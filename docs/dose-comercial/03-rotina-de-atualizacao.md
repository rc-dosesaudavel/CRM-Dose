# Rotina de atualização do CRM

Como uma decisão nova sai da conversa e entra no CRM, sem perder dado e sem o código e a documentação se desencontrarem.

## Regra de ouro

O modelo (`dose-apps/comercial/modelo/modelo-crm.json`) é a única fonte. O código em `src/` e o [dicionário](02-dicionario-crm.md) são gerados dele. Ninguém edita os gerados à mão.

## Passo a passo

1. **Registrar a decisão** em [04-decisoes.md](04-decisoes.md): data, o que mudou, por quê e quem decidiu.
2. **Editar o modelo:**
   - campo novo → um item em `campos` (objeto, categoria, name, label, tipo, tempo, escreve, regra, icon);
   - valor novo numa lista → um item em `listas.<nome>` com `value` em MAIÚSCULO_COM_UNDERLINE;
   - pipeline, view ou regra → `listas.etapasComercial`, `views`, `regras`;
   - deixe `universalIdentifier` de fora: o gerador cria.
3. **Gerar:** `node scripts/gerar-modelo.mjs` (de dentro de `dose-apps/comercial`). Ele valida o modelo, cria os UUIDs novos, grava de volta no modelo, refaz `src/` e o dicionário.
4. **Conferir:** `npm run typecheck`.
5. **Aplicar na instância de teste:** `twenty remote use teste`, `twenty app plan` para ver o que muda e `twenty app apply`. Se o Twenty recusar algo, o erro aparece aqui.
6. **Aplicar na VPS da Dose** depois de olhar no teste: `twenty remote use vps`, `twenty app plan`, `twenty app apply`.
7. **Versionar:** subir `versao` e `atualizadoEm` no modelo; docs vão direto na main; mudança no modelo e no `src/` vai em branch com PR.
8. **Avisar quem usa:** vendedores (campo ou etapa nova) e o n8n (campo que a integração passa a escrever).

## O que nunca fazer

- **Trocar ou apagar um UUID** do modelo. O Twenty passa a tratar o campo como novo e o dado antigo some.
- **Mudar o `value`** de uma opção que já está em uso. Mude só o `label`; o `value` é o que a integração e os relatórios leem.
- **Apagar um campo do modelo** direto. Primeiro desative no CRM e confira que ninguém lê. Só depois tire do modelo. O gerador avisa os arquivos que sobraram e não apaga nada.
- **Guardar dado de saúde** (resposta crua de quiz ou anamnese, remédio, diagnóstico) em qualquer campo.
- **Criar campo pelo painel do Twenty** em produção. Campo criado à mão não está no modelo, e o próximo `apply` não sabe dele.

## Checklist rápido para uma mudança

- [ ] Decisão registrada em 04-decisoes.md
- [ ] Modelo editado
- [ ] Gerador rodou sem erro
- [ ] Typecheck ok
- [ ] Aplicado e conferido no teste
- [ ] Aplicado na VPS
- [ ] Versão do modelo atualizada
- [ ] Vendedores e integração avisados

## Usando com agentes

Para pedir a um agente (Claude Code ou chat) que alimente o CRM:

> Leia `docs/dose-comercial/01-documento-mestre.md` e `03-rotina-de-atualizacao.md`. Aplique esta decisão no modelo `dose-apps/comercial/modelo/modelo-crm.json`, rode o gerador e o typecheck, e registre em `04-decisoes.md`: <decisão>.

O agente prepara e confere. Aplicar na VPS é do Raphael.
