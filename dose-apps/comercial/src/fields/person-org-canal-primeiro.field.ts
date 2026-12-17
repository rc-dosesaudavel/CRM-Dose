// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_CANAL_PRIMEIRO_FIELD_ID = '08b4f829-67c3-4357-85e0-6351200b70e0';

export const PERSON_ORG_CANAL_PRIMEIRO_OPTIONS = [
  { id: 'f7bba4aa-82f9-426e-98cb-daf2b62c7168', value: 'META_ADS', label: "Meta Ads", position: 0, color: 'blue' as const },
  { id: 'b5bc2faa-8703-4dcf-a9e5-bd273cad5f3d', value: 'INSTAGRAM_ORGANICO', label: "Instagram orgânico", position: 1, color: 'pink' as const },
  { id: 'bae78e9b-b59b-427d-b6b6-f0c598f9179d', value: 'BASE', label: "Base", position: 2, color: 'gray' as const },
  { id: '03119055-b669-4534-9c35-2c71e8be238f', value: 'GRUPO_WHATSAPP', label: "Grupo de WhatsApp", position: 3, color: 'green' as const },
  { id: '25e9fe82-55d6-43e5-a35c-2d2905454884', value: 'INDICACAO', label: "Indicação", position: 4, color: 'purple' as const },
  { id: '91009bb3-040c-4534-a087-f8acd3d72961', value: 'DIRETO', label: "Direto", position: 5, color: 'sky' as const },
];

export default defineField({
  universalIdentifier: PERSON_ORG_CANAL_PRIMEIRO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "orgCanalPrimeiro",
  label: "Canal de entrada",
  description: "Grava só se vazio · Tempo: primeiro. Escreve: sb.",
  icon: "IconRoute",
  options: PERSON_ORG_CANAL_PRIMEIRO_OPTIONS,
  isNullable: true,
});
