// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_QUA_MOTIVO_AJUSTE_FIELD_ID = '536c1633-5e9f-4ad0-ba92-99ce169b102e';

export default defineField({
  universalIdentifier: PERSON_QUA_MOTIVO_AJUSTE_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "quaMotivoAjuste",
  label: "Motivo do ajuste",
  description: "Obrigatório se houver ajuste · Tempo: atual. Escreve: crm.",
  icon: "IconNote",
  isNullable: true,
});
