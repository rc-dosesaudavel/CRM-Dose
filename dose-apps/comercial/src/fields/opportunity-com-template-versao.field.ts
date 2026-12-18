// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_TEMPLATE_VERSAO_FIELD_ID = '7f8905d0-877d-4af0-9bfd-5cb8fb35ff1f';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_TEMPLATE_VERSAO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.TEXT,
  name: "comTemplateVersao",
  label: "Versão do template",
  description: "Para os testes A/B · Tempo: atual. Escreve: sb.",
  icon: "IconVersions",
  isNullable: true,
});
