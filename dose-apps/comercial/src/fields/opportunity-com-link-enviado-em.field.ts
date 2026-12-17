// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_LINK_ENVIADO_EM_FIELD_ID = '6d0ae38b-878f-4b8e-b719-21613d4a53d1';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_LINK_ENVIADO_EM_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: "comLinkEnviadoEm",
  label: "Link enviado em",
  description: "Primeiro link de pagamento enviado (etiqueta link-pagamento no Chatwoot) · Tempo: primeiro. Escreve: n8n.",
  icon: "IconLink",
  isNullable: true,
});
