// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_PESSOA_FIELD_ID = 'a417b738-721a-4591-93bb-502d9f9becdc';
export const PERSON_COMPRAS_FIELD_ID = 'cc20470e-3753-4778-88df-115c67fc8179';

export default defineField({
  universalIdentifier: COMPRA_PESSOA_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.RELATION,
  name: "pessoa",
  label: "Pessoa",
  icon: "IconUser",
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: PERSON_COMPRAS_FIELD_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'pessoaId',
  },
});
