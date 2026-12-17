// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_JOR_EVENTOS_WEBINARIO_FIELD_ID = 'cba47b6f-7f10-4744-9c75-285aac2145b0';

export const PERSON_JOR_EVENTOS_WEBINARIO_OPTIONS = [
  { id: '173a3398-0fa8-4817-86ee-2721f436c482', value: 'CONVIDADA', label: "Convidada", position: 0, color: 'gray' as const },
  { id: 'b6ad7194-2f23-4825-a9b9-cd389646451c', value: 'COMPARECEU', label: "Compareceu", position: 1, color: 'blue' as const },
  { id: '694045a4-e508-494d-9155-b3e4c12722b5', value: 'SAIU_ANTES_PITCH', label: "Saiu antes do pitch", position: 2, color: 'orange' as const },
  { id: 'e4b56a93-4af6-4319-ab4f-6e0407f2bec2', value: 'VIU_PITCH', label: "Viu o pitch", position: 3, color: 'purple' as const },
  { id: '5ac033b6-53b9-4199-af88-a364933d1c49', value: 'CLICOU_CHECKOUT', label: "Clicou no checkout", position: 4, color: 'red' as const },
  { id: '096538ba-be40-4de0-824b-43176a6c35ed', value: 'COMPROU', label: "Comprou", position: 5, color: 'green' as const },
];

export default defineField({
  universalIdentifier: PERSON_JOR_EVENTOS_WEBINARIO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.MULTI_SELECT,
  name: "jorEventosWebinario",
  label: "Eventos do webinário",
  description: "Reflete o último webinário da lead; zera a cada novo convite · Tempo: atual. Escreve: sb.",
  icon: "IconPresentation",
  options: PERSON_JOR_EVENTOS_WEBINARIO_OPTIONS,
  isNullable: true,
});
