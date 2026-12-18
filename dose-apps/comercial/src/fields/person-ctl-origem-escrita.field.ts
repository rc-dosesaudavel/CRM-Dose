// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_CTL_ORIGEM_ESCRITA_FIELD_ID = '8747d704-8f30-4250-9c4b-5b00fbf06a05';

export const PERSON_CTL_ORIGEM_ESCRITA_OPTIONS = [
  { id: '8a0922a1-9df7-430c-8462-dd9987da25c4', value: 'N8N_SYNC', label: "n8n (tempo real)", position: 0, color: 'blue' as const },
  { id: 'f306e819-67f2-4ddb-aae2-96dd5d255278', value: 'N8N_LOTE', label: "n8n (lote)", position: 1, color: 'sky' as const },
  { id: '539722ab-82ba-43e6-b75f-d9ef19362c40', value: 'AGENTE_IA', label: "Agente de IA", position: 2, color: 'purple' as const },
  { id: '6211866a-bca3-4806-99af-2c4d4a46c7bd', value: 'MANUAL', label: "Manual", position: 3, color: 'gray' as const },
  { id: '25d1b063-c2c8-42ed-9b3d-e9a45564b6c1', value: 'MIGRACAO_GHL', label: "Migração do GHL", position: 4, color: 'orange' as const },
];

export default defineField({
  universalIdentifier: PERSON_CTL_ORIGEM_ESCRITA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "ctlOrigemEscrita",
  label: "Origem da escrita",
  description: "Toda escrita automatizada carimba · Tempo: atual. Escreve: sb/crm.",
  icon: "IconPencil",
  options: PERSON_CTL_ORIGEM_ESCRITA_OPTIONS,
  isNullable: true,
});
