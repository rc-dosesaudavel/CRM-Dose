// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_PROXIMA_ACAO_FIELD_ID = 'f5ac1f60-4615-4856-a576-6bb2bcfafe7c';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_PROXIMA_ACAO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.TEXT,
  name: "comProximaAcao",
  label: "Próxima ação",
  description: "Tempo: atual. Escreve: crm.",
  icon: "IconArrowRight",
  isNullable: true,
});
