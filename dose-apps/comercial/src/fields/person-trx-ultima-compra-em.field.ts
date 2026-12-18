// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_TRX_ULTIMA_COMPRA_EM_FIELD_ID = 'f13a9bfa-0180-4a6a-92a3-5d36e7a6b960';

export default defineField({
  universalIdentifier: PERSON_TRX_ULTIMA_COMPRA_EM_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE,
  name: "trxUltimaCompraEm",
  label: "Última compra em",
  description: "Data da compra, nunca a data da gravação · Tempo: atual. Escreve: sb.",
  icon: "IconCalendarDollar",
  isNullable: true,
});
