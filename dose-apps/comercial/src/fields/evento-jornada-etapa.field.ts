// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export const EVENTO_JORNADA_ETAPA_FIELD_ID = 'e2b3b68f-a19a-45bd-a74b-a64ed4fbd12b';

export const EVENTO_JORNADA_ETAPA_OPTIONS = [
  { id: '53af488d-177e-4ec3-b5c7-c5a5952401c8', value: 'QUIZ', label: "Quiz", position: 0, color: 'gray' as const },
  { id: '3cc88d23-1ffb-429e-882f-86d30fa79b4e', value: 'CHECKOUT', label: "Checkout", position: 1, color: 'green' as const },
  { id: '12af64b6-78b3-45a4-920b-4a4b2075fa09', value: 'ANAMNESE', label: "Anamnese", position: 2, color: 'sky' as const },
  { id: '30193b64-3efc-4a64-b297-a70400d2ef1e', value: 'ACESSO', label: "Acesso", position: 3, color: 'cyan' as const },
  { id: '0093c9b5-be3b-4ca0-b557-c383f3ba3e61', value: 'UPSELL', label: "Upsell", position: 4, color: 'orange' as const },
  { id: '108251be-ff10-4a4a-bc2e-3a31453fd85b', value: 'AREA_MEMBROS', label: "Área de membros", position: 5, color: 'turquoise' as const },
  { id: '38fccc43-5d39-4b16-868a-73da065eb1d9', value: 'WEBINARIO', label: "Webinário", position: 6, color: 'purple' as const },
  { id: '6b188b44-d432-48c8-9d75-82cd3ff73362', value: 'COMERCIAL', label: "Comercial", position: 7, color: 'red' as const },
];

export default defineField({
  universalIdentifier: EVENTO_JORNADA_ETAPA_FIELD_ID,
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: FieldType.SELECT,
  name: "etapa",
  label: "Etapa",
  description: "Tempo: primeiro. Escreve: sb.",
  icon: "IconStairs",
  options: EVENTO_JORNADA_ETAPA_OPTIONS,
  isNullable: true,
});
