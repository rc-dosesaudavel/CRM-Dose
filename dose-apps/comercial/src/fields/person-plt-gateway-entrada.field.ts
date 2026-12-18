// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_PLT_GATEWAY_ENTRADA_FIELD_ID = 'f97632b6-9240-453e-b9ff-432ac7f75719';

export const PERSON_PLT_GATEWAY_ENTRADA_OPTIONS = [
  { id: '3ec7b494-0fbc-4e62-80d2-555146ab5aeb', value: 'HOTMART', label: "Hotmart", position: 0, color: 'orange' as const },
  { id: '1c35de12-4ef9-44f6-883b-a6ec1f76b247', value: 'BRAIP', label: "Braip", position: 1, color: 'blue' as const },
  { id: '18ebb1c5-7e24-469f-b328-94c4adaa57d1', value: 'ASSINY', label: "Assiny", position: 2, color: 'purple' as const },
  { id: 'd1c2cde2-8497-454c-b57e-f1497fdf3b0f', value: 'OUTRO', label: "Outro", position: 3, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: PERSON_PLT_GATEWAY_ENTRADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "pltGatewayEntrada",
  label: "Gateway de entrada",
  description: "Tempo: primeiro. Escreve: sb.",
  icon: "IconCreditCard",
  options: PERSON_PLT_GATEWAY_ENTRADA_OPTIONS,
  isNullable: true,
});
