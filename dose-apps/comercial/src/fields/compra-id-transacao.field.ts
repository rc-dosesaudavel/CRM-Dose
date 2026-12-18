// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_ID_TRANSACAO_FIELD_ID = '175636a5-9cb2-43c0-aba1-d3d15f46dac0';

export default defineField({
  universalIdentifier: COMPRA_ID_TRANSACAO_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.TEXT,
  name: "idTransacao",
  label: "ID da transação",
  description: "Trava de idempotência · Tempo: primeiro. Escreve: sb.",
  icon: "IconKey",
  isNullable: true,
  isUnique: true,
});
