// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ID_CADEMI_FIELD_ID = '75f25463-f2bb-4c7e-bc1e-9a8629360b6e';

export default defineField({
  universalIdentifier: PERSON_ID_CADEMI_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "idCademi",
  label: "ID na Cademi",
  description: "Suporte à entrega · Tempo: primeiro. Escreve: sb.",
  icon: "IconSchool",
  isNullable: true,
});
