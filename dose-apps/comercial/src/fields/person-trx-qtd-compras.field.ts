// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_TRX_QTD_COMPRAS_FIELD_ID = 'd2a90b97-bbcb-47b5-89b4-21e1ab873f82';

export default defineField({
  universalIdentifier: PERSON_TRX_QTD_COMPRAS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: "trxQtdCompras",
  label: "Qtd. de compras",
  description: "Só aprovadas · Tempo: atual. Escreve: sb.",
  icon: "IconHash",
  isNullable: true,
});
