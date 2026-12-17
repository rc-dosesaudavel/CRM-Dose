// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_JOR_ETAPA_ATUAL_FIELD_ID = '29830c68-e673-468a-839f-cf0634ddd253';

export const PERSON_JOR_ETAPA_ATUAL_OPTIONS = [
  { id: '566f27fc-8599-4381-a600-fb6b71657026', value: 'QUIZ_RESPONDIDO', label: "Quiz respondido", position: 0, color: 'gray' as const },
  { id: 'e18b9c0e-def7-4c68-a577-f9f94b38344c', value: 'COMPROU_FRONT', label: "Comprou o front (R$ 37)", position: 1, color: 'blue' as const },
  { id: '077296f4-064f-4aff-83ab-26b78d7d3cf2', value: 'ANAMNESE_PENDENTE', label: "Anamnese pendente", position: 2, color: 'yellow' as const },
  { id: 'ca350b18-cb7c-491b-a5b9-7229d1550203', value: 'ANAMNESE_PREENCHIDA', label: "Anamnese preenchida", position: 3, color: 'sky' as const },
  { id: '49684a8b-c6f4-40ba-9918-4203b9ecab19', value: 'ACESSO_ENVIADO', label: "Acesso enviado", position: 4, color: 'cyan' as const },
  { id: '0bdeb940-8e5f-4e3a-9c59-c3229c0b4d2a', value: 'ACESSOU_CADEMI', label: "Acessou a Cademi", position: 5, color: 'turquoise' as const },
  { id: 'd1bf4d03-b10b-4f1b-8c90-8d0c8c59a54f', value: 'VIU_UPSELL', label: "Viu o upsell", position: 6, color: 'orange' as const },
  { id: 'e671c32c-1d83-4e9e-98de-0f8986ffb55f', value: 'COMPROU_UPSELL', label: "Comprou o upsell", position: 7, color: 'green' as const },
  { id: 'c79d5b71-e924-4b73-b713-57ad216f67e9', value: 'EM_WEBINARIO', label: "Em webinário", position: 8, color: 'purple' as const },
  { id: '3f6eb78b-ce52-4eda-a989-567ef1cbb3f6', value: 'NO_COMERCIAL', label: "No Comercial", position: 9, color: 'red' as const },
  { id: '8f922abe-1b4f-4ba5-a9af-c9fe3f702796', value: 'CLIENTE_FISICO', label: "Cliente de produto físico", position: 10, color: 'grass' as const },
];

export default defineField({
  universalIdentifier: PERSON_JOR_ETAPA_ATUAL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "jorEtapaAtual",
  label: "Etapa da jornada",
  description: "Última etapa alcançada; só avança · Tempo: atual. Escreve: sb.",
  icon: "IconStairs",
  options: PERSON_JOR_ETAPA_ATUAL_OPTIONS,
  isNullable: true,
});
