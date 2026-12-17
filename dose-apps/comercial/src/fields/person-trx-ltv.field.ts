// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_TRX_LTV_FIELD_ID = '574693a6-3290-401a-a507-8d899e02343f';

export default defineField({
  universalIdentifier: PERSON_TRX_LTV_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.CURRENCY,
  name: "trxLtv",
  label: "LTV",
  description: "Compras aprovadas menos reembolsos, em BRL · Tempo: atual. Escreve: sb.",
  icon: "IconCurrencyReal",
  isNullable: true,
});
