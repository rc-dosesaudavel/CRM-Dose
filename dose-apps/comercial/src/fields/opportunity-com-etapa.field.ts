// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_ETAPA_FIELD_ID = 'a9734706-d308-48dd-a244-0366877a1677';

export const OPPORTUNITY_COM_ETAPA_OPTIONS = [
  { id: '4f396f76-3059-4809-92b3-86debd044649', value: 'NOVA', label: "Nova", position: 0, color: 'gray' as const, description: "Lead entrou no Comercial com cenário e Tier" },
  { id: '65c9e262-4174-43c4-965c-070ab88bd239', value: 'CONTATADA', label: "Contatada", position: 1, color: 'sky' as const, description: "Primeira tentativa de contato registrada" },
  { id: '3942bc75-107b-4340-8c79-16515c764ae7', value: 'CONECTADA', label: "Conectada", position: 2, color: 'blue' as const, description: "A lead respondeu" },
  { id: 'b7e63206-6e7b-410d-9558-e49f2864a62a', value: 'PROPOSTA_RECEBIDA', label: "Proposta recebida", position: 3, color: 'purple' as const, description: "A lead abriu ou respondeu à condição" },
  { id: 'dae9f358-9ff5-4820-ae7e-9843abf049f6', value: 'LINK_ENVIADO', label: "Link de pagamento enviado", position: 4, color: 'amber' as const },
  { id: 'ea7d5a96-cd0b-435e-940b-a785fb700503', value: 'GANHA', label: "Ganha", position: 5, color: 'green' as const, description: "Pagamento aprovado confirmado pelo checkout" },
  { id: 'acee868c-e808-46b4-8c11-8b64b625a9e0', value: 'PERDIDA', label: "Perdida", position: 6, color: 'red' as const, description: "Motivo de perda obrigatório" },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_ETAPA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.SELECT,
  name: "comEtapa",
  label: "Etapa comercial",
  description: "Muda quando a lead faz algo observável, não o vendedor · Tempo: atual. Escreve: sb/crm.",
  icon: "IconLayoutKanban",
  options: OPPORTUNITY_COM_ETAPA_OPTIONS,
  isNullable: true,
  defaultValue: "'NOVA'",
});
