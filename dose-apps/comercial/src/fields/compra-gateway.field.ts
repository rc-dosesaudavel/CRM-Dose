// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_GATEWAY_FIELD_ID = '36742bbd-943a-46b7-8c7a-960e172432ff';

export const COMPRA_GATEWAY_OPTIONS = [
  { id: 'e4567a17-e0c0-4094-8a5f-63457e4b5356', value: 'HOTMART', label: "Hotmart", position: 0, color: 'orange' as const },
  { id: '45b0cd28-b85c-4666-ba03-9f5f5af6df05', value: 'BRAIP', label: "Braip", position: 1, color: 'blue' as const },
  { id: '7f3d2f48-896b-4505-b795-8fc839b7087f', value: 'ASSINY', label: "Assiny", position: 2, color: 'purple' as const },
  { id: '1f65cd6b-ff92-47ed-ab88-a7b4b37c1d55', value: 'OUTRO', label: "Outro", position: 3, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: COMPRA_GATEWAY_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.SELECT,
  name: "gateway",
  label: "Gateway",
  description: "Tempo: primeiro. Escreve: sb.",
  icon: "IconCreditCard",
  options: COMPRA_GATEWAY_OPTIONS,
  isNullable: true,
});
