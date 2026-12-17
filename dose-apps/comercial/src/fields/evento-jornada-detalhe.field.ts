// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export const EVENTO_JORNADA_DETALHE_FIELD_ID = '5c209455-0b95-4d24-a84a-f52823c544b5';

export default defineField({
  universalIdentifier: EVENTO_JORNADA_DETALHE_FIELD_ID,
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: FieldType.TEXT,
  name: "detalhe",
  label: "Detalhe",
  description: "Só informação não clínica · Tempo: primeiro. Escreve: sb.",
  icon: "IconInfoCircle",
  isNullable: true,
});
