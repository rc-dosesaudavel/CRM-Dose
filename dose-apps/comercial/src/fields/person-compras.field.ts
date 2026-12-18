// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';
import { COMPRA_PESSOA_FIELD_ID, PERSON_COMPRAS_FIELD_ID } from './compra-pessoa.field';

export default defineField({
  universalIdentifier: PERSON_COMPRAS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: "compras",
  label: "Compras",
  icon: "IconShoppingCart",
  relationTargetObjectMetadataUniversalIdentifier: COMPRA_OBJECT_ID,
  relationTargetFieldMetadataUniversalIdentifier: COMPRA_PESSOA_FIELD_ID,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
