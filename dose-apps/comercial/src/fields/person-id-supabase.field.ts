// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_ID_SUPABASE_FIELD_ID = '422cd382-0271-4d85-89bf-2a73bd39cd14';

export default defineField({
  universalIdentifier: PERSON_ID_SUPABASE_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: "idSupabase",
  label: "ID no Supabase",
  description: "UUID da pessoa no Supabase da monetização; elo com o registro completo · Tempo: primeiro. Escreve: sb.",
  icon: "IconDatabase",
  isNullable: true,
  isUnique: true,
});
