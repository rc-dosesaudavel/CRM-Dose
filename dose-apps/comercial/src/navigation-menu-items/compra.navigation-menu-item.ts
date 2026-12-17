// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export default defineNavigationMenuItem({
  universalIdentifier: 'ddd965d8-8ad7-4393-822f-e07819665657',
  position: 2,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: COMPRA_OBJECT_ID,
});
