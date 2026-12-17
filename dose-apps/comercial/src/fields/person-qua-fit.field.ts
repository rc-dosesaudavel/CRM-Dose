// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_FIT_FIELD_ID = '501cd2ff-a5af-42b5-a754-b50146e590c3';

export default defineField({
  universalIdentifier: PERSON_QUA_FIT_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "quaFit",
  label: "Fit",
  description: "0–100; dinheiro pesa mais, depois necessidade e urgência · Tempo: atual. Escreve: sb.",
  icon: "IconTarget",
  isNullable: true,
});
