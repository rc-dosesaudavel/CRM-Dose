// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ENG_VIU_PITCH_FIELD_ID = '0dab581e-f27e-45d1-9eca-9d86b8528558';

export default defineField({
  universalIdentifier: PERSON_ENG_VIU_PITCH_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: "engViuPitch",
  label: "Viu o pitch",
  description: "Em qualquer webinário · Tempo: atual. Escreve: sb.",
  icon: "IconEye",
  defaultValue: false,
});
