// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ID_MANYCHAT_FIELD_ID = '337492ec-d00e-4904-9605-75eb3ee31254';

export default defineField({
  universalIdentifier: PERSON_ID_MANYCHAT_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "idManychat",
  label: "ID no ManyChat",
  description: "Permite pedir disparo pontual · Tempo: primeiro. Escreve: sb.",
  icon: "IconBrandMessenger",
  isNullable: true,
});
