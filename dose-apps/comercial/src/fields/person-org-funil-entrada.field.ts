// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_FUNIL_ENTRADA_FIELD_ID = 'efd9dac0-dde6-4936-8890-f67cc9bdd18e';

export const PERSON_ORG_FUNIL_ENTRADA_OPTIONS = [
  { id: 'e5beb8d1-1a5b-4a3e-8de4-739cae92a4eb', value: 'QUIZ_INLEAD', label: "Quiz (Inlead)", position: 0, color: 'blue' as const },
  { id: '62c20bb8-0374-4760-9c6f-29ceb6d59c30', value: 'CHECKOUT_DIRETO', label: "Checkout direto", position: 1, color: 'green' as const },
  { id: '87517e0e-350f-4e5c-b0c1-604e1f963ae2', value: 'CAPTURA_WEBINAR', label: "Captura de webinário", position: 2, color: 'orange' as const },
  { id: 'd77c27a2-9ad1-4faf-b067-d50b9e5befd1', value: 'GRUPO', label: "Grupo", position: 3, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: PERSON_ORG_FUNIL_ENTRADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "orgFunilEntrada",
  label: "Funil de entrada",
  description: "Grava só se vazio · Tempo: primeiro. Escreve: sb.",
  icon: "IconFilter",
  options: PERSON_ORG_FUNIL_ENTRADA_OPTIONS,
  isNullable: true,
});
