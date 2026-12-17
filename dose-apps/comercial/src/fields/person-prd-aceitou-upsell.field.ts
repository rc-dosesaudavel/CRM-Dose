// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_PRD_ACEITOU_UPSELL_FIELD_ID = 'b580be86-6415-4237-84a0-f647136e66e4';

export default defineField({
  universalIdentifier: PERSON_PRD_ACEITOU_UPSELL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: "prdAceitouUpsell",
  label: "Aceitou o upsell",
  description: "Tempo: atual. Escreve: sb.",
  icon: "IconThumbUp",
  defaultValue: false,
});
