// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export const EVENTO_JORNADA_ID_EXTERNO_FIELD_ID = 'e422a32e-bd92-4862-b804-37a29934540f';

export default defineField({
  universalIdentifier: EVENTO_JORNADA_ID_EXTERNO_FIELD_ID,
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: FieldType.TEXT,
  name: "idExterno",
  label: "ID externo",
  description: "Trava de idempotência no formato FONTE:id (ex.: HOTMART:HP123); nunca repete · Tempo: primeiro. Escreve: sb.",
  icon: "IconKey",
  isNullable: true,
  isUnique: true,
});
