// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_PROXIMA_ACAO_EM_FIELD_ID = '228500e6-d154-4abe-a64e-09a9fa02814e';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_PROXIMA_ACAO_EM_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: "comProximaAcaoEm",
  label: "Próxima ação em",
  description: "Tempo: atual. Escreve: crm.",
  icon: "IconCalendarDue",
  isNullable: true,
});
