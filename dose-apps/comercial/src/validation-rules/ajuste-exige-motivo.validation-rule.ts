// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineValidationRule,
} from 'twenty-sdk/define';
import { PERSON_QUA_MOTIVO_AJUSTE_FIELD_ID } from '../fields/person-qua-motivo-ajuste.field';

export default defineValidationRule({
  universalIdentifier: 'b7d9033d-1b40-4e7a-b9d3-3fd1c659f8b7',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  name: "Ajuste de score exige motivo",
  expression: "not isDefined(quaAjusteManual) or quaAjusteManual == 0 or isNonEmptyString(quaMotivoAjuste)",
  message: "Explique o motivo do ajuste manual do score",
  errorFieldUniversalIdentifier: PERSON_QUA_MOTIVO_AJUSTE_FIELD_ID,
});
