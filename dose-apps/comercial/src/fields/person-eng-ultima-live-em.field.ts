// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ENG_ULTIMA_LIVE_EM_FIELD_ID = '91ea51a7-8547-4dc9-81b7-2320ca7b0a61';

export default defineField({
  universalIdentifier: PERSON_ENG_ULTIMA_LIVE_EM_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE,
  name: "engUltimaLiveEm",
  label: "Última live em",
  description: "Data do evento, nunca a data da gravação · Tempo: atual. Escreve: sb.",
  icon: "IconCalendar",
  isNullable: true,
});
