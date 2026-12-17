// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_ENGAJAMENTO_FIELD_ID = '27f6675b-dc7e-4367-a4d2-6cc28993829f';

export default defineField({
  universalIdentifier: PERSON_QUA_ENGAJAMENTO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "quaEngajamento",
  label: "Engajamento (score)",
  description: "0–100; comportamento na jornada · Tempo: atual. Escreve: sb.",
  icon: "IconActivity",
  isNullable: true,
});
