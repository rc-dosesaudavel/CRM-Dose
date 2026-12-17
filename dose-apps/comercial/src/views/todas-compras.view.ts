// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  ViewType,
  defineView,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';
import { COMPRA_NAME_FIELD_ID } from '../objects/compra.object';
import { COMPRA_PESSOA_FIELD_ID } from '../fields/compra-pessoa.field';
import { COMPRA_PRODUTO_FIELD_ID } from '../fields/compra-produto.field';
import { COMPRA_ETAPA_VENDA_FIELD_ID } from '../fields/compra-etapa-venda.field';
import { COMPRA_VALOR_FIELD_ID } from '../fields/compra-valor.field';
import { COMPRA_STATUS_FIELD_ID } from '../fields/compra-status.field';
import { COMPRA_COMPRADO_EM_FIELD_ID } from '../fields/compra-comprado-em.field';

export default defineView({
  universalIdentifier: '8d975063-8071-4a03-b99a-d8d5db0acd45',
  name: "Todas as compras",
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: ViewType.TABLE,
  icon: "IconShoppingCart",
  position: 0,
  fields: [
    { universalIdentifier: '72e3e99f-5f68-4b82-8291-19d8d14b9123', fieldMetadataUniversalIdentifier: COMPRA_NAME_FIELD_ID, position: 0, isVisible: true, size: 220 },
    { universalIdentifier: 'b5d4d227-f3b6-40c5-be3d-3451003ab9d6', fieldMetadataUniversalIdentifier: COMPRA_PESSOA_FIELD_ID, position: 1, isVisible: true, size: 160 },
    { universalIdentifier: 'ab421890-9989-46c6-8342-c5ba620d1a00', fieldMetadataUniversalIdentifier: COMPRA_PRODUTO_FIELD_ID, position: 2, isVisible: true, size: 160 },
    { universalIdentifier: 'a9458ad2-6cd9-483d-8432-169525434480', fieldMetadataUniversalIdentifier: COMPRA_ETAPA_VENDA_FIELD_ID, position: 3, isVisible: true, size: 160 },
    { universalIdentifier: 'a2689b2f-b25d-4ed5-9ca4-51b866cfc9d5', fieldMetadataUniversalIdentifier: COMPRA_VALOR_FIELD_ID, position: 4, isVisible: true, size: 160 },
    { universalIdentifier: '69f3ebae-4e75-49e1-a1e6-5f306bd62943', fieldMetadataUniversalIdentifier: COMPRA_STATUS_FIELD_ID, position: 5, isVisible: true, size: 160 },
    { universalIdentifier: '0438ebe3-2c5b-4bff-8563-86c43cba9e1c', fieldMetadataUniversalIdentifier: COMPRA_COMPRADO_EM_FIELD_ID, position: 6, isVisible: true, size: 160 },
  ],
});
