// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ENG_RESUMO_JORNADA_FIELD_ID = '02975018-dd84-4da8-8821-54f517ca246a';

export default defineField({
  universalIdentifier: PERSON_ENG_RESUMO_JORNADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "engResumoJornada",
  label: "Resumo da jornada",
  description: "Leitura em 5 segundos, ex.: \"front 03/09 · anamnese ok · 2 lives · pitch 09/09\" · Tempo: atual. Escreve: sb.",
  icon: "IconAlignLeft",
  isNullable: true,
});
