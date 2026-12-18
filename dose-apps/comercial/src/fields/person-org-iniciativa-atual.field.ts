// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ORG_INICIATIVA_ATUAL_FIELD_ID = '121ee7ed-faad-49d6-acda-ffd5eed9beb9';

export default defineField({
  universalIdentifier: PERSON_ORG_INICIATIVA_ATUAL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "orgIniciativaAtual",
  label: "Iniciativa atual",
  description: "Iniciativa que trabalha a lead agora · Tempo: atual. Escreve: sb→crm.",
  icon: "IconFlag",
  isNullable: true,
});
