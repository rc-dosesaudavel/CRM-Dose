// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineValidationRule,
} from 'twenty-sdk/define';
import { OPPORTUNITY_COM_MOTIVO_PERDA_FIELD_ID } from '../fields/opportunity-com-motivo-perda.field';

export default defineValidationRule({
  universalIdentifier: 'c5f1663d-b587-46c7-9df2-d3bed828022b',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  name: "Perda exige motivo",
  expression: "comEtapa != 'PERDIDA' or isDefined(comMotivoPerda)",
  message: "Escolha o motivo de perda antes de marcar como Perdida",
  errorFieldUniversalIdentifier: OPPORTUNITY_COM_MOTIVO_PERDA_FIELD_ID,
});
