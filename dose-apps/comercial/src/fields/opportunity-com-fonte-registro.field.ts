// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_FONTE_REGISTRO_FIELD_ID = '3d7ce863-1b53-41d2-a39b-692338a89ec4';

export const OPPORTUNITY_COM_FONTE_REGISTRO_OPTIONS = [
  { id: 'e5bec7bc-e498-4767-9df0-f617e1fccfe2', value: 'ANOTACAO', label: "Anotação do vendedor", position: 0, color: 'gray' as const },
  { id: '4cf4d0bd-64b9-4525-b8fd-7bbafa762b69', value: 'CONVERSA', label: "Conversa no WhatsApp", position: 1, color: 'green' as const },
  { id: 'dfb60edf-8747-41a9-ba2c-61d38c8122de', value: 'LIGACAO', label: "Ligação", position: 2, color: 'purple' as const },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_FONTE_REGISTRO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.SELECT,
  name: "comFonteRegistro",
  label: "Fonte do registro",
  description: "De onde veio o ganho ou a perda · Tempo: atual. Escreve: crm.",
  icon: "IconNotes",
  options: OPPORTUNITY_COM_FONTE_REGISTRO_OPTIONS,
  isNullable: true,
});
