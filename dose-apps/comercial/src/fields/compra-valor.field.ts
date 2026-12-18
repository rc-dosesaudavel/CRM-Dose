// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_VALOR_FIELD_ID = 'a26160c4-019e-4428-945e-360f473a844c';

export default defineField({
  universalIdentifier: COMPRA_VALOR_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.CURRENCY,
  name: "valor",
  label: "Valor",
  description: "BRL, convertido uma vez · Tempo: primeiro. Escreve: sb.",
  icon: "IconCurrencyReal",
  isNullable: true,
});
