// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_INICIATIVA_ENTRADA_FIELD_ID = '27ba356f-dda3-4317-9fdd-d5560501b26e';

export default defineField({
  universalIdentifier: PERSON_ORG_INICIATIVA_ENTRADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "orgIniciativaEntrada",
  label: "Iniciativa de entrada",
  description: "Padrão tipo-produto-mmaa (ex.: webinar-thermo-1226) · Tempo: primeiro. Escreve: sb.",
  icon: "IconFlag",
  isNullable: true,
});
