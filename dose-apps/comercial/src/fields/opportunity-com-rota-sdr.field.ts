// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_ROTA_SDR_FIELD_ID = 'abd92854-175e-4241-973c-418670a5d45d';

export const OPPORTUNITY_COM_ROTA_SDR_OPTIONS = [
  { id: '39ef6b63-80ef-41c6-9830-76474cd159dd', value: 'CHECKOUT_DIRETO', label: "Link do checkout direto", position: 0, color: 'green' as const },
  { id: '50f16407-f2a3-42a5-9568-fd2a28f1ebe9', value: 'GIOVANNI_WHATSAPP', label: "Giovanni (WhatsApp)", position: 1, color: 'blue' as const },
  { id: '8421d80b-82c1-499b-b925-53ddd23defbe', value: 'THIAGO_LIGACAO', label: "Thiago (ligação)", position: 2, color: 'purple' as const },
  { id: '0a211a7c-1e6f-4168-9d8d-524549cd0eb7', value: 'SO_AGENTE_SDR', label: "Só agente SDR", position: 3, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_ROTA_SDR_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.SELECT,
  name: "comRotaSdr",
  label: "Rota do SDR",
  description: "Muito áudio/interação → Thiago; objetiva → Giovanni; caso de pagamento → checkout · Tempo: atual. Escreve: sb/crm.",
  icon: "IconArrowsSplit",
  options: OPPORTUNITY_COM_ROTA_SDR_OPTIONS,
  isNullable: true,
});
