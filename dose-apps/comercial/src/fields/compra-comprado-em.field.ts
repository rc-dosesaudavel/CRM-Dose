// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_COMPRADO_EM_FIELD_ID = '3a38ec85-bd83-483c-b842-bdb5486292b9';

export default defineField({
  universalIdentifier: COMPRA_COMPRADO_EM_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.DATE_TIME,
  name: "compradoEm",
  label: "Comprado em",
  description: "Hora do pagamento na origem · Tempo: primeiro. Escreve: sb.",
  icon: "IconCalendar",
  isNullable: true,
});
