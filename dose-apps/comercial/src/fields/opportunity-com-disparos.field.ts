// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_DISPAROS_FIELD_ID = 'ec54b2fa-0684-4294-913b-9cc391244cc4';

export const OPPORTUNITY_COM_DISPAROS_OPTIONS = [
  { id: '525f2d36-c696-40ad-8573-da375eda9cf8', value: 'D1_ENVIADO', label: "D+1 enviado", position: 0, color: 'blue' as const },
  { id: '7af1811c-e9a9-4561-924d-749e52aab10e', value: 'FOLLOWUP_1', label: "Follow-up 1", position: 1, color: 'sky' as const },
  { id: '40ab456c-106a-4622-9d61-97612df9b9b4', value: 'FOLLOWUP_2', label: "Follow-up 2", position: 2, color: 'cyan' as const },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_DISPAROS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.MULTI_SELECT,
  name: "comDisparos",
  label: "Disparos",
  description: "Tempo: acumulado. Escreve: sb.",
  icon: "IconSend",
  options: OPPORTUNITY_COM_DISPAROS_OPTIONS,
  isNullable: true,
});
