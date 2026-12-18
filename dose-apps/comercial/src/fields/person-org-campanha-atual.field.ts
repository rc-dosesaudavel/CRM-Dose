// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_CAMPANHA_ATUAL_FIELD_ID = '4b88501e-6627-40e8-8ed1-f1da4fcf6a26';

export default defineField({
  universalIdentifier: PERSON_ORG_CAMPANHA_ATUAL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "orgCampanhaAtual",
  label: "Campanha atual",
  description: "utm_campaign da última entrada · Tempo: atual. Escreve: sb.",
  icon: "IconSpeakerphone",
  isNullable: true,
});
