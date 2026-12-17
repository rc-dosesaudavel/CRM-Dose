// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';
import { EVENTO_JORNADA_PESSOA_FIELD_ID, PERSON_EVENTOS_JORNADA_FIELD_ID } from './evento-jornada-pessoa.field';

export default defineField({
  universalIdentifier: PERSON_EVENTOS_JORNADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: "eventosJornada",
  label: "Eventos da jornada",
  icon: "IconTimeline",
  relationTargetObjectMetadataUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  relationTargetFieldMetadataUniversalIdentifier: EVENTO_JORNADA_PESSOA_FIELD_ID,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
