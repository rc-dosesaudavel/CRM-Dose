// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_DATA_PROMETIDA_FIELD_ID = '79a45be2-846e-4a0b-84ae-78e4c0ca4717';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_DATA_PROMETIDA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.DATE,
  name: "comDataPrometida",
  label: "Data prometida de pagamento",
  description: "Data que a lead combinou para pagar; substitui o lembrete de data · Tempo: atual. Escreve: crm.",
  icon: "IconCalendarDue",
  isNullable: true,
});
