// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_CALCULADO_EM_FIELD_ID = '6cb80126-580a-4f78-a01d-3c2357abd8fc';

export default defineField({
  universalIdentifier: PERSON_QUA_CALCULADO_EM_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: "quaCalculadoEm",
  label: "Score calculado em",
  description: "Data do último cálculo · Tempo: atual. Escreve: sb.",
  icon: "IconClock",
  isNullable: true,
});
