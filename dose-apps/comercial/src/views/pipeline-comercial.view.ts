// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  ViewType,
  defineView,
} from 'twenty-sdk/define';
import { OPPORTUNITY_COM_CENARIO_ENTRADA_FIELD_ID } from '../fields/opportunity-com-cenario-entrada.field';
import { OPPORTUNITY_COM_TIER_ENTRADA_FIELD_ID } from '../fields/opportunity-com-tier-entrada.field';
import { OPPORTUNITY_COM_ROTA_SDR_FIELD_ID } from '../fields/opportunity-com-rota-sdr.field';
import { OPPORTUNITY_COM_PRODUTO_OFERTADO_FIELD_ID } from '../fields/opportunity-com-produto-ofertado.field';
import { OPPORTUNITY_COM_PROXIMA_ACAO_EM_FIELD_ID } from '../fields/opportunity-com-proxima-acao-em.field';
import { OPPORTUNITY_COM_ETAPA_FIELD_ID, OPPORTUNITY_COM_ETAPA_OPTIONS } from '../fields/opportunity-com-etapa.field';

export default defineView({
  universalIdentifier: '7ca96892-1c07-487c-a263-c88156100779',
  name: "Pipeline Comercial",
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: ViewType.KANBAN,
  icon: "IconLayoutKanban",
  position: 0,
  fields: [
    { universalIdentifier: 'b8376dd1-1bc7-404a-bf8e-51aaffc9913a', fieldMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.fields.name.universalIdentifier, position: 0, isVisible: true, size: 220 },
    { universalIdentifier: '41a28656-af77-4b63-a359-f505c863ae2d', fieldMetadataUniversalIdentifier: OPPORTUNITY_COM_CENARIO_ENTRADA_FIELD_ID, position: 1, isVisible: true, size: 160 },
    { universalIdentifier: '1569c28c-6af2-43a2-b1f5-6dc409d61a09', fieldMetadataUniversalIdentifier: OPPORTUNITY_COM_TIER_ENTRADA_FIELD_ID, position: 2, isVisible: true, size: 160 },
    { universalIdentifier: 'f2ec6491-6565-4480-a6cb-5a1e17ae87ab', fieldMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.fields.owner.universalIdentifier, position: 3, isVisible: true, size: 160 },
    { universalIdentifier: '5d284320-05df-41a9-90b5-feb340530b1d', fieldMetadataUniversalIdentifier: OPPORTUNITY_COM_ROTA_SDR_FIELD_ID, position: 4, isVisible: true, size: 160 },
    { universalIdentifier: '29a7d9b0-8142-422b-950b-92a6141ecaaf', fieldMetadataUniversalIdentifier: OPPORTUNITY_COM_PRODUTO_OFERTADO_FIELD_ID, position: 5, isVisible: true, size: 160 },
    { universalIdentifier: 'c2c59794-ae50-4847-a21d-b9ca1acb36ab', fieldMetadataUniversalIdentifier: OPPORTUNITY_COM_PROXIMA_ACAO_EM_FIELD_ID, position: 6, isVisible: true, size: 160 },
  ],
  mainGroupByFieldMetadataUniversalIdentifier: OPPORTUNITY_COM_ETAPA_FIELD_ID,
  groups: [
    { universalIdentifier: '2634e9ea-8424-41cf-b1e8-3612643f8ec6', fieldValue: OPPORTUNITY_COM_ETAPA_OPTIONS[0].value, position: 0, isVisible: true },
    { universalIdentifier: 'ddd6c995-004f-4bf0-8f7e-67feb18b7d4b', fieldValue: OPPORTUNITY_COM_ETAPA_OPTIONS[1].value, position: 1, isVisible: true },
    { universalIdentifier: '900089c5-1fc3-486b-a831-747f9da9c6f5', fieldValue: OPPORTUNITY_COM_ETAPA_OPTIONS[2].value, position: 2, isVisible: true },
    { universalIdentifier: '4e95164a-2db6-4172-9169-05662d453e81', fieldValue: OPPORTUNITY_COM_ETAPA_OPTIONS[3].value, position: 3, isVisible: true },
    { universalIdentifier: 'a786ed67-7726-4861-aa19-23b240fb5904', fieldValue: OPPORTUNITY_COM_ETAPA_OPTIONS[4].value, position: 4, isVisible: true },
    { universalIdentifier: '4e87e931-bddc-41b5-a349-eabf2f0febd5', fieldValue: OPPORTUNITY_COM_ETAPA_OPTIONS[5].value, position: 5, isVisible: true },
    { universalIdentifier: '42b7e493-d3f9-451c-9d44-857ed5f6399f', fieldValue: OPPORTUNITY_COM_ETAPA_OPTIONS[6].value, position: 6, isVisible: true },
  ],
});
