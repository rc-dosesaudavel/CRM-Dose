// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_TENTATIVAS_CONTATO_FIELD_ID = '7fd7ff46-cc6e-4094-a6fe-1d6ebd6b9625';

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_TENTATIVAS_CONTATO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.NUMBER,
  name: "comTentativasContato",
  label: "Tentativas de contato",
  description: "Incrementa a cada tentativa · Tempo: acumulado. Escreve: sb/crm.",
  icon: "IconPhoneCall",
  isNullable: true,
});
