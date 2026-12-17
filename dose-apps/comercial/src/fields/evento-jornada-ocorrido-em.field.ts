// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export const EVENTO_JORNADA_OCORRIDO_EM_FIELD_ID = '63ce92c4-b031-40da-a485-4fc9d20f2dc4';

export default defineField({
  universalIdentifier: EVENTO_JORNADA_OCORRIDO_EM_FIELD_ID,
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: FieldType.DATE_TIME,
  name: "ocorridoEm",
  label: "Ocorrido em",
  description: "Hora do fato na origem, nunca a hora da gravação · Tempo: primeiro. Escreve: sb.",
  icon: "IconClock",
  isNullable: true,
});
