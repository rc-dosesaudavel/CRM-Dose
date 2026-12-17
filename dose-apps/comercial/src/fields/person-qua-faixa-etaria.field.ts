// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_FAIXA_ETARIA_FIELD_ID = '685dfd3d-6dac-4f5c-b2a2-bd95cbb5737e';

export const PERSON_QUA_FAIXA_ETARIA_OPTIONS = [
  { id: '3e418433-0a58-430e-b3a4-06d2a2c64dc7', value: 'ATE_39', label: "Até 39", position: 0, color: 'sky' as const },
  { id: 'f545ff2d-a2e4-432a-8ab3-cb2f38704ca8', value: 'DE_40_A_44', label: "40 a 44", position: 1, color: 'blue' as const },
  { id: '47319775-f963-4650-8853-e7687f04d291', value: 'DE_45_A_49', label: "45 a 49", position: 2, color: 'iris' as const },
  { id: '16afc483-8dd1-4304-b7cc-e373371d691d', value: 'DE_50_A_54', label: "50 a 54", position: 3, color: 'purple' as const },
  { id: 'c76f0fea-76fe-43b0-902f-a9d9a49022cc', value: 'DE_55_A_59', label: "55 a 59", position: 4, color: 'plum' as const },
  { id: '924f1317-9507-47ce-a5cc-23b7866183d3', value: 'MAIS_DE_60', label: "60 ou mais", position: 5, color: 'pink' as const },
];

export default defineField({
  universalIdentifier: PERSON_QUA_FAIXA_ETARIA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "quaFaixaEtaria",
  label: "Faixa etária",
  description: "Faixas a validar com a Marina · Tempo: atual. Escreve: sb.",
  icon: "IconCake",
  options: PERSON_QUA_FAIXA_ETARIA_OPTIONS,
  isNullable: true,
});
