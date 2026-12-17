// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_MOTIVO_GANHO_FIELD_ID = 'b7c514c1-408f-4777-858a-11bce3e08c89';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_MOTIVO_GANHO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.TEXT,
  name: "comMotivoGanho",
  label: "Motivo do ganho",
  description: "O que fez a lead comprar; alimenta o leadscore junto com o motivo de perda · Tempo: atual. Escreve: crm.",
  icon: "IconTrophy",
  isNullable: true,
});
