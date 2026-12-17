// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_CTL_SUPRIMIDO_FIELD_ID = 'c2247a8a-1111-402b-bdfa-981e83aaf2d1';

export default defineField({
  universalIdentifier: PERSON_CTL_SUPRIMIDO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: "ctlSuprimido",
  label: "Suprimido (não contatar)",
  description: "Espelho da blacklist; o Comercial não edita · Tempo: atual. Escreve: sb.",
  icon: "IconBan",
  defaultValue: false,
});
