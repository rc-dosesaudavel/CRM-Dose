// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_JOR_TEMPO_PRIMEIRO_ACESSO_FIELD_ID = 'bf872438-42a5-4e8d-88e0-dcb10e53a3f7';

export const PERSON_JOR_TEMPO_PRIMEIRO_ACESSO_OPTIONS = [
  { id: '9313b99b-f4b7-4929-a7e8-d41efab02ea5', value: 'ATE_1H', label: "Até 1h", position: 0, color: 'green' as const },
  { id: 'b3df7010-c758-4b48-9c28-21915891674c', value: 'ATE_3H', label: "Até 3h", position: 1, color: 'grass' as const },
  { id: 'c77ef3b3-51c3-475c-a8d1-03af8e9113ba', value: 'ATE_5H', label: "Até 5h", position: 2, color: 'yellow' as const },
  { id: '2cf91abe-8436-4065-9fc0-45a064666914', value: 'ATE_12H', label: "Até 12h", position: 3, color: 'orange' as const },
  { id: 'e4d82bb4-baa7-40f4-9ec3-47058f8e4717', value: 'MAIS_DE_12H', label: "Mais de 12h", position: 4, color: 'red' as const },
  { id: 'f7c73a4f-2091-4f7d-b4be-9d1e50ff50ff', value: 'NUNCA_ACESSOU', label: "Nunca acessou", position: 5, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: PERSON_JOR_TEMPO_PRIMEIRO_ACESSO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "jorTempoPrimeiroAcesso",
  label: "Tempo até o 1º acesso",
  description: "Faixa entre a compra e o 1º acesso na Cademi · Tempo: primeiro. Escreve: sb.",
  icon: "IconClockHour4",
  options: PERSON_JOR_TEMPO_PRIMEIRO_ACESSO_OPTIONS,
  isNullable: true,
});
