// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_STATUS_FIELD_ID = '371cc3c2-6830-42f4-bac9-1bbed09ed65b';

export const COMPRA_STATUS_OPTIONS = [
  { id: '1258f5da-a06e-40c8-b1ef-a944d74324b1', value: 'APROVADA', label: "Aprovada", position: 0, color: 'green' as const },
  { id: '8fa7f713-866d-438e-a35d-119b3cfca25e', value: 'REEMBOLSADA', label: "Reembolsada", position: 1, color: 'orange' as const },
  { id: '82aaa98e-6ce1-4b3d-b10f-4f0512947c21', value: 'CHARGEBACK', label: "Chargeback", position: 2, color: 'red' as const },
  { id: '727f1fb8-523c-459b-aa00-a0924049c342', value: 'CANCELADA', label: "Cancelada", position: 3, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: COMPRA_STATUS_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.SELECT,
  name: "status",
  label: "Status",
  description: "Tempo: atual. Escreve: sb.",
  icon: "IconProgress",
  options: COMPRA_STATUS_OPTIONS,
  isNullable: true,
  defaultValue: "'APROVADA'",
});
