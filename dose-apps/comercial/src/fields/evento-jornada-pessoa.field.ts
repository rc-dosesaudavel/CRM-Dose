// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export const EVENTO_JORNADA_PESSOA_FIELD_ID = '11c40ea3-dd39-420d-9f0e-4b32ddee9220';
export const PERSON_EVENTOS_JORNADA_FIELD_ID = '5139a7e5-cabd-463e-b7aa-809422367314';

export default defineField({
  universalIdentifier: EVENTO_JORNADA_PESSOA_FIELD_ID,
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: FieldType.RELATION,
  name: "pessoa",
  label: "Pessoa",
  icon: "IconUser",
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: PERSON_EVENTOS_JORNADA_FIELD_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'pessoaId',
  },
});
