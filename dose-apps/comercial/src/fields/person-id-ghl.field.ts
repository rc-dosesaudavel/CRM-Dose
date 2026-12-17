// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ID_GHL_FIELD_ID = '7b34932d-cc1d-4303-8fc2-53a21e07ae0c';

export default defineField({
  universalIdentifier: PERSON_ID_GHL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "idGhl",
  label: "ID no GHL",
  description: "Id do contato no GHL; usado na migração e na convivência · Tempo: primeiro. Escreve: n8n.",
  icon: "IconId",
  isNullable: true,
  isUnique: true,
});
