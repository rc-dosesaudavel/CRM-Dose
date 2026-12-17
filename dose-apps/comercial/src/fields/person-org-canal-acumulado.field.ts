// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_CANAL_ACUMULADO_FIELD_ID = '483cb308-bd81-4802-b974-34bd4ae9a836';

export const PERSON_ORG_CANAL_ACUMULADO_OPTIONS = [
  { id: '55340345-968c-4668-b42f-fc124fdb6c85', value: 'META_ADS', label: "Meta Ads", position: 0, color: 'blue' as const },
  { id: '44844d19-fe84-4a68-8961-b664cea42438', value: 'INSTAGRAM_ORGANICO', label: "Instagram orgânico", position: 1, color: 'pink' as const },
  { id: 'f36a347a-cccb-44b4-86a9-5079c2558077', value: 'BASE', label: "Base", position: 2, color: 'gray' as const },
  { id: 'fe0e9435-97f4-479a-b08f-4ca575c88abf', value: 'GRUPO_WHATSAPP', label: "Grupo de WhatsApp", position: 3, color: 'green' as const },
  { id: '64595e93-14d2-4ddd-b634-8e0ee6dd6c39', value: 'INDICACAO', label: "Indicação", position: 4, color: 'purple' as const },
  { id: 'e007e0e0-3027-4f63-9094-9677adf7212e', value: 'DIRETO', label: "Direto", position: 5, color: 'sky' as const },
];

export default defineField({
  universalIdentifier: PERSON_ORG_CANAL_ACUMULADO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.MULTI_SELECT,
  name: "orgCanalAcumulado",
  label: "Canais por onde passou",
  description: "União sem duplicar; nunca remove · Tempo: acumulado. Escreve: sb.",
  icon: "IconRoute",
  options: PERSON_ORG_CANAL_ACUMULADO_OPTIONS,
  isNullable: true,
});
