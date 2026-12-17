// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_JOR_MARCOS_FIELD_ID = 'f48f5e36-e85d-4e3e-a3be-6575dce61751';

export const PERSON_JOR_MARCOS_OPTIONS = [
  { id: '3c50bad8-e3c2-4ee7-b95f-8ffe56111484', value: 'QUIZ_RESPONDIDO', label: "Quiz respondido", position: 0, color: 'gray' as const },
  { id: '07e5bc9c-8208-4731-854d-73856525ba29', value: 'COMPROU_FRONT', label: "Comprou o front", position: 1, color: 'blue' as const },
  { id: '59dbef34-71d3-45e4-b03e-823de35cb013', value: 'ANAMNESE_PREENCHIDA', label: "Anamnese preenchida", position: 2, color: 'sky' as const },
  { id: 'd40f2740-8085-4cf8-8104-be184b31125c', value: 'ACESSOU_CADEMI', label: "Acessou a Cademi", position: 3, color: 'turquoise' as const },
  { id: 'dfd749d8-b7d2-4ac6-8518-dd52c139494d', value: 'VIU_UPSELL', label: "Viu o upsell", position: 4, color: 'orange' as const },
  { id: '07d9ec89-eadf-44f0-b648-2dead9d6aeef', value: 'COMPROU_UPSELL', label: "Comprou o upsell", position: 5, color: 'green' as const },
  { id: '72e3da58-2f9c-4564-876c-0c626cec9e88', value: 'VIU_CONTEUDO_PRODUTO', label: "Viu aula ou ebook de produto", position: 6, color: 'amber' as const },
];

export default defineField({
  universalIdentifier: PERSON_JOR_MARCOS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.MULTI_SELECT,
  name: "jorMarcos",
  label: "Marcos da jornada",
  description: "Tudo o que a lead já fez; nunca remove · Tempo: acumulado. Escreve: sb.",
  icon: "IconChecklist",
  options: PERSON_JOR_MARCOS_OPTIONS,
  isNullable: true,
});
