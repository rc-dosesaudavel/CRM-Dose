// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_OBJECAO_PRINCIPAL_FIELD_ID = '20f8f828-646b-41cd-b5e4-ffa252ae3703';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_OBJECAO_PRINCIPAL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.TEXT,
  name: "comObjecaoPrincipal",
  label: "Objeção principal",
  description: "Vira lista quando o catálogo de objeções fechar · Tempo: atual. Escreve: crm.",
  icon: "IconMessageReport",
  isNullable: true,
});
