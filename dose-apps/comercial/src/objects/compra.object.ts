// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import { defineObject, FieldType } from 'twenty-sdk/define';

export const COMPRA_OBJECT_ID = '7d35869f-b719-4a14-b9c2-705a9d923669';
export const COMPRA_NAME_FIELD_ID = 'f5f33832-a9d6-4efd-af95-613e17fa6979';

export default defineObject({
  universalIdentifier: COMPRA_OBJECT_ID,
  nameSingular: "compra",
  namePlural: "compras",
  labelSingular: "Compra",
  labelPlural: "Compras",
  description: "Uma compra aprovada, reembolsada ou cancelada, com produto, etapa de venda e valor",
  icon: "IconShoppingCart",
  labelIdentifierFieldMetadataUniversalIdentifier: COMPRA_NAME_FIELD_ID,
  fields: [
    {
      universalIdentifier: COMPRA_NAME_FIELD_ID,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc',
    },
  ],
});
