// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_AJUSTE_MANUAL_FIELD_ID = '0bae21f2-a9c3-495f-bbd3-9f3cd6e25e68';

export default defineField({
  universalIdentifier: PERSON_QUA_AJUSTE_MANUAL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "quaAjusteManual",
  label: "Ajuste manual do score",
  description: "−20 a +20; exige motivo · Tempo: atual. Escreve: crm.",
  icon: "IconAdjustments",
  isNullable: true,
});
