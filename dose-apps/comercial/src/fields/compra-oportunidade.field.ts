// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_OPORTUNIDADE_FIELD_ID = 'f4a2996a-89f6-483c-a9b9-a785c72aebaf';
export const OPPORTUNITY_COMPRAS_FIELD_ID = 'e7c0f1e5-e12f-4f6f-bf94-fe186776626a';

export default defineField({
  universalIdentifier: COMPRA_OPORTUNIDADE_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.RELATION,
  name: "oportunidade",
  label: "Oportunidade",
  icon: "IconTargetArrow",
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: OPPORTUNITY_COMPRAS_FIELD_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'oportunidadeId',
  },
});
