// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_CANAL_ATUAL_FIELD_ID = '7bf32b87-6e24-416d-8d1c-7ef3c215ae74';

export const PERSON_ORG_CANAL_ATUAL_OPTIONS = [
  { id: '7a323d3d-004e-46e6-9d1b-4977f5835768', value: 'META_ADS', label: "Meta Ads", position: 0, color: 'blue' as const },
  { id: '68e67987-e982-4606-9975-13a5c2159226', value: 'INSTAGRAM_ORGANICO', label: "Instagram orgânico", position: 1, color: 'pink' as const },
  { id: '7af664e5-ec2f-4878-9792-119d599c037b', value: 'BASE', label: "Base", position: 2, color: 'gray' as const },
  { id: '8798bdf3-3342-4cd7-88a6-f0d45252b627', value: 'GRUPO_WHATSAPP', label: "Grupo de WhatsApp", position: 3, color: 'green' as const },
  { id: 'b1f26b62-4be4-48fa-b960-087d83108bf2', value: 'INDICACAO', label: "Indicação", position: 4, color: 'purple' as const },
  { id: '342c2b8c-7465-45c4-a064-db3eb341d7de', value: 'DIRETO', label: "Direto", position: 5, color: 'sky' as const },
];

export default defineField({
  universalIdentifier: PERSON_ORG_CANAL_ATUAL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "orgCanalAtual",
  label: "Canal atual",
  description: "Sempre sobrescreve · Tempo: atual. Escreve: sb.",
  icon: "IconRoute2",
  options: PERSON_ORG_CANAL_ATUAL_OPTIONS,
  isNullable: true,
});
