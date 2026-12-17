// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineValidationRule,
} from 'twenty-sdk/define';
import { PERSON_QUA_AJUSTE_MANUAL_FIELD_ID } from '../fields/person-qua-ajuste-manual.field';

export default defineValidationRule({
  universalIdentifier: 'c11a128e-71f6-4dcc-9893-22d4b64639df',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  name: "Ajuste entre -20 e +20",
  expression: "not isDefined(quaAjusteManual) or (quaAjusteManual >= -20 and quaAjusteManual <= 20)",
  message: "O ajuste manual vai de -20 a +20",
  errorFieldUniversalIdentifier: PERSON_QUA_AJUSTE_MANUAL_FIELD_ID,
});
