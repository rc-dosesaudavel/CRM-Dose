// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ID_CHATWOOT_FIELD_ID = 'e91682ff-812f-4694-afcd-5e9c09f9e73e';

export default defineField({
  universalIdentifier: PERSON_ID_CHATWOOT_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "idChatwoot",
  label: "ID no Chatwoot",
  description: "Conversa do agente de Suporte ou do SDR · Tempo: primeiro. Escreve: sb.",
  icon: "IconMessages",
  isNullable: true,
});
