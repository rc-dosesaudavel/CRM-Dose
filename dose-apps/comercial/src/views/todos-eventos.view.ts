// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  ViewType,
  defineView,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';
import { EVENTO_JORNADA_NAME_FIELD_ID } from '../objects/evento-jornada.object';
import { EVENTO_JORNADA_PESSOA_FIELD_ID } from '../fields/evento-jornada-pessoa.field';
import { EVENTO_JORNADA_TIPO_FIELD_ID } from '../fields/evento-jornada-tipo.field';
import { EVENTO_JORNADA_ETAPA_FIELD_ID } from '../fields/evento-jornada-etapa.field';
import { EVENTO_JORNADA_FONTE_FIELD_ID } from '../fields/evento-jornada-fonte.field';
import { EVENTO_JORNADA_OCORRIDO_EM_FIELD_ID } from '../fields/evento-jornada-ocorrido-em.field';

export default defineView({
  universalIdentifier: '01886542-f1d9-4c5a-81c7-91e071e33552',
  name: "Todos os eventos",
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: ViewType.TABLE,
  icon: "IconTimeline",
  position: 0,
  fields: [
    { universalIdentifier: '1f1d2451-ddf6-4ee3-80a3-90d9c30e8524', fieldMetadataUniversalIdentifier: EVENTO_JORNADA_NAME_FIELD_ID, position: 0, isVisible: true, size: 220 },
    { universalIdentifier: '95a47ac9-d4be-46f6-b81e-019f46481c68', fieldMetadataUniversalIdentifier: EVENTO_JORNADA_PESSOA_FIELD_ID, position: 1, isVisible: true, size: 160 },
    { universalIdentifier: 'a7899379-a7c1-4ee3-9600-5b2dfb43ec6d', fieldMetadataUniversalIdentifier: EVENTO_JORNADA_TIPO_FIELD_ID, position: 2, isVisible: true, size: 160 },
    { universalIdentifier: '9908d24f-b259-492b-9527-947b1fb02d01', fieldMetadataUniversalIdentifier: EVENTO_JORNADA_ETAPA_FIELD_ID, position: 3, isVisible: true, size: 160 },
    { universalIdentifier: '687688b1-c9f6-4d20-810f-5cd24ea61379', fieldMetadataUniversalIdentifier: EVENTO_JORNADA_FONTE_FIELD_ID, position: 4, isVisible: true, size: 160 },
    { universalIdentifier: '58210043-a84e-4816-8a0f-5f687a9264d6', fieldMetadataUniversalIdentifier: EVENTO_JORNADA_OCORRIDO_EM_FIELD_ID, position: 5, isVisible: true, size: 160 },
  ],
});
