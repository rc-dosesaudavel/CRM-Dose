// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ENG_WEBINARIOS_ASSISTIDOS_FIELD_ID = 'c0e4097b-1bcf-406c-ab5d-700427b53b53';

export default defineField({
  universalIdentifier: PERSON_ENG_WEBINARIOS_ASSISTIDOS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "engWebinariosAssistidos",
  label: "Webinários assistidos",
  description: "Soma de presenças · Tempo: acumulado. Escreve: sb.",
  icon: "IconPlayerPlay",
  isNullable: true,
});
