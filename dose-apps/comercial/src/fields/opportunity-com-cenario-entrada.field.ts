// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_CENARIO_ENTRADA_FIELD_ID = '8e0fd63b-e4c6-4e8a-aa47-67ee3d7cec99';

export const OPPORTUNITY_COM_CENARIO_ENTRADA_OPTIONS = [
  { id: '077b9939-f104-406d-8139-55016d5629d9', value: 'WEB_SAIU_ANTES_PITCH', label: "Saiu antes do pitch", position: 0, color: 'orange' as const },
  { id: '51348442-ac9a-4b1d-84b2-be41cbbf7ce7', value: 'WEB_VIU_PITCH_SEM_CLIQUE', label: "Viu o pitch e não clicou", position: 1, color: 'purple' as const },
  { id: '69749dcb-f2c0-404c-81f2-e423ee364ec7', value: 'WEB_CHECKOUT_ABANDONADO', label: "Clicou no checkout e não comprou", position: 2, color: 'red' as const },
  { id: 'b5cfd465-e184-47b6-8895-6e4a3cfe4c30', value: 'WEB_NAO_COMPARECEU_2D', label: "Não compareceu em 2 dias", position: 3, color: 'gray' as const },
  { id: '06b57b1a-68d5-4889-bddd-9a69281732b2', value: 'UPSELL_NAO_COMPROU', label: "Saiu do upsell sem comprar", position: 4, color: 'yellow' as const },
  { id: '32b6b41c-3547-4777-af68-f6697d32b0f8', value: 'RECEPTIVO_CONTEUDO_PRODUTO', label: "Receptivo: viu conteúdo de produto", position: 5, color: 'green' as const },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_CENARIO_ENTRADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.SELECT,
  name: "comCenarioEntrada",
  label: "Cenário de entrada",
  description: "Define o template do D+1 · Tempo: primeiro. Escreve: sb.",
  icon: "IconSignRight",
  options: OPPORTUNITY_COM_CENARIO_ENTRADA_OPTIONS,
  isNullable: true,
});
