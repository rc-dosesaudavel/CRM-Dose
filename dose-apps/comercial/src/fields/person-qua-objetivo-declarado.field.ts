// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_OBJETIVO_DECLARADO_FIELD_ID = '31a4948c-63ed-4634-b327-315cdaf5d33c';

export default defineField({
  universalIdentifier: PERSON_QUA_OBJETIVO_DECLARADO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "quaObjetivoDeclarado",
  label: "Objetivo declarado",
  description: "Categoria do quiz, nunca a resposta crua; vira lista quando o quiz for inventariado · Tempo: atual. Escreve: sb.",
  icon: "IconTargetArrow",
  isNullable: true,
});
