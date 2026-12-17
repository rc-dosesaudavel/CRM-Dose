// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_JOR_CONVITES_WEBINARIO_FIELD_ID = 'de148257-5fa9-426d-adde-81ee337caf28';

export default defineField({
  universalIdentifier: PERSON_JOR_CONVITES_WEBINARIO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "jorConvitesWebinario",
  label: "Convites de webinário",
  description: "Quantos dias de convite recebeu · Tempo: acumulado. Escreve: sb.",
  icon: "IconMailForward",
  isNullable: true,
});
