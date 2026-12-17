// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';
import { COMPRA_OPORTUNIDADE_FIELD_ID, OPPORTUNITY_COMPRAS_FIELD_ID } from './compra-oportunidade.field';

export default defineField({
  universalIdentifier: OPPORTUNITY_COMPRAS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.RELATION,
  name: "compras",
  label: "Compras",
  icon: "IconShoppingCart",
  relationTargetObjectMetadataUniversalIdentifier: COMPRA_OBJECT_ID,
  relationTargetFieldMetadataUniversalIdentifier: COMPRA_OPORTUNIDADE_FIELD_ID,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
