// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export default defineNavigationMenuItem({
  universalIdentifier: '60d1c68a-0429-4a3e-a3a5-88d00ea028b5',
  position: 1,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
});
