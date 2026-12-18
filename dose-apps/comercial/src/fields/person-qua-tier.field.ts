// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_TIER_FIELD_ID = '71f06f62-2407-4fc0-a91e-5a6875bab104';

export const PERSON_QUA_TIER_OPTIONS = [
  { id: '4b7ebc4a-b02f-4337-a65d-15cda21914cb', value: 'A', label: "A", position: 0, color: 'green' as const },
  { id: '7eaa5766-19ff-4bf7-aff3-dacc55a0362b', value: 'B', label: "B", position: 1, color: 'grass' as const },
  { id: '7909d916-c209-46c0-8d4a-dbc519c54e4d', value: 'C', label: "C", position: 2, color: 'yellow' as const },
  { id: '94c4d235-9405-4ceb-829c-383a3a157d6a', value: 'D', label: "D", position: 3, color: 'orange' as const },
  { id: '13ef3c50-abe1-46b2-9265-0244bf51ed1b', value: 'E', label: "E", position: 4, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: PERSON_QUA_TIER_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "quaTier",
  label: "Faixa do score",
  description: "Calculada no Supabase; A 80–100, B 65–79, C 45–64, D 25–44, E 0–24 · Tempo: atual. Escreve: sb.",
  icon: "IconMedal",
  options: PERSON_QUA_TIER_OPTIONS,
  isNullable: true,
});
