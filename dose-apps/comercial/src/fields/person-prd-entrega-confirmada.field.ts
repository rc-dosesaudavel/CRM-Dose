// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_PRD_ENTREGA_CONFIRMADA_FIELD_ID = '8cdcb274-be1f-4858-80b4-eae8f0fdd135';

export default defineField({
  universalIdentifier: PERSON_PRD_ENTREGA_CONFIRMADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: "prdEntregaConfirmada",
  label: "Entrega confirmada",
  description: "Acesso na Cademi confirmado · Tempo: atual. Escreve: sb.",
  icon: "IconCircleCheck",
  defaultValue: false,
});
