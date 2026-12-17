// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_ENTROU_EM_FIELD_ID = 'b34a6787-8c8a-41f2-8cca-33435fd3bad1';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_ENTROU_EM_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: "comEntrouEm",
  label: "Entrou no Comercial em",
  description: "Meia-noite do dia do webinário, ou logo após o upsell sem webinário · Tempo: primeiro. Escreve: sb.",
  icon: "IconClockPlay",
  isNullable: true,
});
