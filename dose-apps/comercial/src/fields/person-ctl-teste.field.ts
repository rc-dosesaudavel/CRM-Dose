// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_CTL_TESTE_FIELD_ID = 'e17d0f4b-f1b1-4a9b-9e38-c49b80c0ce03';

export default defineField({
  universalIdentifier: PERSON_CTL_TESTE_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: "ctlTeste",
  label: "Contato de teste",
  description: "Sai de todo relatório · Tempo: atual. Escreve: sb/crm.",
  icon: "IconFlask",
  defaultValue: false,
});
