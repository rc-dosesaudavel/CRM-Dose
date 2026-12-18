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
  { id: '4d492101-efba-4b9e-8cc1-a3a6b9da8277', value: 'FRONT_23H', label: "Front 23h: comprou o front e recebeu o disparo", position: 6, color: 'blue' as const },
  { id: 'e2214ae4-f08f-4372-bfd0-8b453ba6083f', value: 'AREA_MEMBROS_THERMO', label: "Área de membros: Thermo Dose", position: 7, color: 'red' as const },
  { id: '0382e5c5-02d3-4b23-863a-d23464e5d43d', value: 'AREA_MEMBROS_DOSE_VIDA', label: "Área de membros: Dose Vida", position: 8, color: 'green' as const },
  { id: '8b4345c0-0e88-4a77-84ac-3c1a6ea9a785', value: 'CONSULTA_INDIVIDUAL', label: "Pediu consulta individual", position: 9, color: 'pink' as const },
  { id: 'f94c1926-72cb-446b-b6a7-cf03846db457', value: 'POS_WEBINAR', label: "Pós-webinário (kit)", position: 10, color: 'purple' as const },
  { id: '2f6cab2c-3806-4c1d-888e-3aaadde5a554', value: 'RECUPERACAO_SUPER_COMBO', label: "Recuperação: Super Combo", position: 11, color: 'amber' as const },
  { id: 'cf574230-a6bb-409c-a2d0-28c09a434e03', value: 'INSTAGRAM_DIRECT', label: "Direct do Instagram", position: 12, color: 'turquoise' as const },
  { id: '0f3d421c-97b4-4291-878e-cd31c64e086f', value: 'POS_SUPORTE', label: "Pós-suporte (dia seguinte)", position: 13, color: 'sky' as const },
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
