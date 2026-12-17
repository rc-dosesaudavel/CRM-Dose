// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_VERSAO_FORMULA_FIELD_ID = 'dbde2459-d472-4de1-8933-f2f03b59045a';

export default defineField({
  universalIdentifier: PERSON_QUA_VERSAO_FORMULA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "quaVersaoFormula",
  label: "Versão da fórmula",
  description: "Ex.: v1.0; obrigatório para comparar coortes · Tempo: atual. Escreve: sb.",
  icon: "IconVersions",
  isNullable: true,
});
