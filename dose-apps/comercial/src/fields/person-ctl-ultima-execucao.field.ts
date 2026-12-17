// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_CTL_ULTIMA_EXECUCAO_FIELD_ID = 'a1f898ef-c533-4ebf-9314-45630b998753';

export default defineField({
  universalIdentifier: PERSON_CTL_ULTIMA_EXECUCAO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "ctlUltimaExecucao",
  label: "Última execução",
  description: "workflow:execução:timestamp · Tempo: atual. Escreve: sb.",
  icon: "IconRobot",
  isNullable: true,
});
