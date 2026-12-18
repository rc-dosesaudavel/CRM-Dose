// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_SCORE_FIELD_ID = '90217744-a552-4e06-a589-2775861fa761';

export default defineField({
  universalIdentifier: PERSON_QUA_SCORE_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "quaScore",
  label: "Leadscore",
  description: "0–100 = Fit + Engajamento · Tempo: atual. Escreve: sb.",
  icon: "IconGauge",
  isNullable: true,
});
