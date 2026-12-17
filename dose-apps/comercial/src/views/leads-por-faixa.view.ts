// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  ViewType,
  defineView,
} from 'twenty-sdk/define';
import { PERSON_QUA_SCORE_FIELD_ID } from '../fields/person-qua-score.field';
import { PERSON_JOR_ETAPA_ATUAL_FIELD_ID } from '../fields/person-jor-etapa-atual.field';
import { PERSON_ENG_RESUMO_JORNADA_FIELD_ID } from '../fields/person-eng-resumo-jornada.field';
import { PERSON_PRD_COMPRADO_FIELD_ID } from '../fields/person-prd-comprado.field';
import { PERSON_QUA_TIER_FIELD_ID, PERSON_QUA_TIER_OPTIONS } from '../fields/person-qua-tier.field';

export default defineView({
  universalIdentifier: '00716d0c-a5f8-4a68-b6b3-1832509e0ac5',
  name: "Leads por faixa",
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: ViewType.KANBAN,
  icon: "IconMedal",
  position: 0,
  fields: [
    { universalIdentifier: '7afde9ff-252c-4c61-85d1-1cf859202960', fieldMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.fields.name.universalIdentifier, position: 0, isVisible: true, size: 220 },
    { universalIdentifier: '2dccc956-2137-4103-836b-39a245fdb9ff', fieldMetadataUniversalIdentifier: PERSON_QUA_SCORE_FIELD_ID, position: 1, isVisible: true, size: 160 },
    { universalIdentifier: '14daf81c-d598-4d25-9db1-ef2c01ff0601', fieldMetadataUniversalIdentifier: PERSON_JOR_ETAPA_ATUAL_FIELD_ID, position: 2, isVisible: true, size: 160 },
    { universalIdentifier: '8edcc341-561b-4694-b82b-215bf452b599', fieldMetadataUniversalIdentifier: PERSON_ENG_RESUMO_JORNADA_FIELD_ID, position: 3, isVisible: true, size: 160 },
    { universalIdentifier: 'a2112291-0071-4050-850d-36b3a0d2c051', fieldMetadataUniversalIdentifier: PERSON_PRD_COMPRADO_FIELD_ID, position: 4, isVisible: true, size: 160 },
  ],
  mainGroupByFieldMetadataUniversalIdentifier: PERSON_QUA_TIER_FIELD_ID,
  groups: [
    { universalIdentifier: '55b7f6b6-0cfd-4690-8e50-4c2c861b6947', fieldValue: PERSON_QUA_TIER_OPTIONS[0].value, position: 0, isVisible: true },
    { universalIdentifier: 'e4e3c758-9bc0-4903-8c40-f1bb3010e10c', fieldValue: PERSON_QUA_TIER_OPTIONS[1].value, position: 1, isVisible: true },
    { universalIdentifier: '9e0726f8-06f4-4e5e-bea5-f3737a85f3c1', fieldValue: PERSON_QUA_TIER_OPTIONS[2].value, position: 2, isVisible: true },
    { universalIdentifier: '3c63616f-36c6-45b8-b3fb-a2d4cb296153', fieldValue: PERSON_QUA_TIER_OPTIONS[3].value, position: 3, isVisible: true },
    { universalIdentifier: 'fd25f8a6-2773-4402-8851-bba6453da7ef', fieldValue: PERSON_QUA_TIER_OPTIONS[4].value, position: 4, isVisible: true },
  ],
});
