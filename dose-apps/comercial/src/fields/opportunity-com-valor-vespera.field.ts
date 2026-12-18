// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_VALOR_VESPERA_FIELD_ID = '484afbc4-2b70-4b0b-8f22-584ccef13647';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_VALOR_VESPERA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.CURRENCY,
  name: "comValorVespera",
  label: "Valor ofertado na véspera",
  description: "A primeira oferta do Comercial nunca contradiz este valor · Tempo: primeiro. Escreve: sb.",
  icon: "IconCurrencyReal",
  isNullable: true,
});
