// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_CAMPANHA_PRIMEIRA_FIELD_ID = '2d99ccdc-a946-4de3-b068-1565278a395c';

export default defineField({
  universalIdentifier: PERSON_ORG_CAMPANHA_PRIMEIRA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "orgCampanhaPrimeira",
  label: "Campanha de entrada",
  description: "utm_campaign cru; convenção de nomes do Jonas · Tempo: primeiro. Escreve: sb.",
  icon: "IconSpeakerphone",
  isNullable: true,
});
