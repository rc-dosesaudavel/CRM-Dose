// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_TIER_ENTRADA_FIELD_ID = 'c5249edd-43f7-410b-ab91-50c6f469925b';

export const OPPORTUNITY_COM_TIER_ENTRADA_OPTIONS = [
  { id: 'b1b582e6-89a4-4bcc-bf0b-1a458e35777a', value: 'A', label: "A", position: 0, color: 'green' as const },
  { id: '22e4f543-1064-45e1-807c-8e2a19972b00', value: 'B', label: "B", position: 1, color: 'grass' as const },
  { id: '5423661f-5854-4fc1-b453-2a1d34970022', value: 'C', label: "C", position: 2, color: 'yellow' as const },
  { id: '65a71f00-ff5d-4c29-9ea3-025062e98cbd', value: 'D', label: "D", position: 3, color: 'orange' as const },
  { id: '817601f2-22e4-428e-910a-a66be0eef040', value: 'E', label: "E", position: 4, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_TIER_ENTRADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.SELECT,
  name: "comTierEntrada",
  label: "Faixa na entrada",
  description: "Foto do Tier quando entrou no Comercial · Tempo: primeiro. Escreve: sb.",
  icon: "IconMedal",
  options: OPPORTUNITY_COM_TIER_ENTRADA_OPTIONS,
  isNullable: true,
});
