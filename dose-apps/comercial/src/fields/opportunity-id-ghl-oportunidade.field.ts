// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_ID_GHL_OPORTUNIDADE_FIELD_ID = '60f9bca7-b589-495c-a327-c2580ec0fa3b';

export default defineField({
  universalIdentifier: OPPORTUNITY_ID_GHL_OPORTUNIDADE_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.TEXT,
  name: "idGhlOportunidade",
  label: "ID da oportunidade no GHL",
  description: "Id da oportunidade no GHL; usado na migração e na convivência · Tempo: primeiro. Escreve: n8n.",
  icon: "IconId",
  isNullable: true,
  isUnique: true,
});
