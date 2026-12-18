// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_VALORES_ENVIADOS_EM_FIELD_ID = '17f2c559-c3f2-48ed-82e6-c16872e2863c';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_VALORES_ENVIADOS_EM_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: "comValoresEnviadosEm",
  label: "Valores enviados em",
  description: "Primeira vez que a lead recebeu o preço (etiqueta valores-enviados no Chatwoot) · Tempo: primeiro. Escreve: n8n.",
  icon: "IconCurrencyReal",
  isNullable: true,
});
