// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_ENGAJAMENTO_FIELD_ID = 'd0819202-d301-4b66-8e1d-5416bb5fa45c';

export const OPPORTUNITY_COM_ENGAJAMENTO_OPTIONS = [
  { id: 'ad787c10-7e68-464b-8512-a3a26768ac80', value: 'RESPONDEU', label: "Respondeu", position: 0, color: 'green' as const },
  { id: 'b896255c-f5fa-480d-8d24-5a70b6228499', value: 'MANDOU_AUDIO', label: "Mandou áudio", position: 1, color: 'purple' as const },
  { id: '954d999e-fd07-42f4-afce-92226f2b86aa', value: 'SEM_RESPOSTA_48H', label: "48h sem resposta", position: 2, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_ENGAJAMENTO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.MULTI_SELECT,
  name: "comEngajamento",
  label: "Engajamento na conversa",
  description: "48h sem resposta leva à próxima etapa, salvo combinado · Tempo: atual. Escreve: sb/crm.",
  icon: "IconMessageCircle",
  options: OPPORTUNITY_COM_ENGAJAMENTO_OPTIONS,
  isNullable: true,
});
