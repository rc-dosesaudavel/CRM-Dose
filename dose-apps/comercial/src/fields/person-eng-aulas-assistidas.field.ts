// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ENG_AULAS_ASSISTIDAS_FIELD_ID = '44a16749-412e-4cf7-be33-a14f5ade0900';

export default defineField({
  universalIdentifier: PERSON_ENG_AULAS_ASSISTIDAS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "engAulasAssistidas",
  label: "Aulas assistidas na Cademi",
  description: "Depende da Cademi expor esse dado · Tempo: atual. Escreve: sb.",
  icon: "IconBook",
  isNullable: true,
});
