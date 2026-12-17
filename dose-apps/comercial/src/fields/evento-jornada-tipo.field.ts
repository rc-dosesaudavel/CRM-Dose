// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export const EVENTO_JORNADA_TIPO_FIELD_ID = '0b41a8b7-3022-464a-ae15-c8f6891b7cae';

export const EVENTO_JORNADA_TIPO_OPTIONS = [
  { id: '51353db1-cf7a-4879-8459-bf0316885e19', value: 'QUIZ_RESPONDIDO', label: "Quiz respondido", position: 0, color: 'gray' as const },
  { id: 'b9b10b51-ba65-47ce-8d7b-4a245ef5e801', value: 'COMPRA_APROVADA', label: "Compra aprovada", position: 1, color: 'green' as const },
  { id: 'c67e1376-21c7-4176-aa12-cca44ee8f31a', value: 'CARRINHO_ABANDONADO', label: "Carrinho abandonado", position: 2, color: 'orange' as const },
  { id: '350ef691-78f8-4cb1-8720-0f080fb21e64', value: 'PIX_GERADO_NAO_PAGO', label: "PIX gerado e não pago", position: 3, color: 'amber' as const },
  { id: '071a5b3c-0974-45f3-9097-0477c99776c1', value: 'REEMBOLSO', label: "Reembolso", position: 4, color: 'red' as const },
  { id: 'e332a096-4feb-49b3-8e5b-7e0d81642651', value: 'ANAMNESE_CONVITE_ENVIADO', label: "Convite da anamnese enviado", position: 5, color: 'sky' as const },
  { id: 'f7798191-0b40-4142-9ef2-dd16042d6b59', value: 'ANAMNESE_PREENCHIDA', label: "Anamnese preenchida", position: 6, color: 'blue' as const },
  { id: '875a106c-fd63-454a-9c5f-9e1a28658dd3', value: 'ACESSO_MAGIC_LINK_ENVIADO', label: "Magic link enviado", position: 7, color: 'cyan' as const },
  { id: '432f57b8-5bf0-47b5-bdbd-cb350ae00463', value: 'ACESSO_ENTREGA_ADICIONADA', label: "Entrega adicionada", position: 8, color: 'turquoise' as const },
  { id: 'f3d917f9-cb6a-4e4c-9001-a038bca5b238', value: 'ACESSO_ENTREGA_ERRO', label: "Entrega com erro", position: 9, color: 'crimson' as const },
  { id: 'f60a34a1-71eb-4904-8d7a-4b2f6ca03cdc', value: 'UPSELL_VIU_VIDEO', label: "Upsell: viu o vídeo", position: 10, color: 'yellow' as const },
  { id: '0610a031-0fe7-4a50-9727-44f695161bff', value: 'UPSELL_CLICOU', label: "Upsell: clicou no link", position: 11, color: 'orange' as const },
  { id: '2fd03bae-cc36-4da9-add1-9c9a1b3e443c', value: 'UPSELL_COMPROU', label: "Upsell: comprou", position: 12, color: 'grass' as const },
  { id: 'b9286423-5928-43d0-bd2d-9ed978b5298f', value: 'CADEMI_PRIMEIRO_ACESSO', label: "Cademi: 1º acesso", position: 13, color: 'jade' as const },
  { id: '1b0093af-f0d6-4bf6-92e5-ad96558ce7c4', value: 'CADEMI_AULA_ASSISTIDA', label: "Cademi: aula assistida", position: 14, color: 'mint' as const },
  { id: '61aa9846-79eb-4849-a467-13884dae3e22', value: 'CADEMI_VIU_CONTEUDO_PRODUTO', label: "Cademi: viu aula ou ebook de produto", position: 15, color: 'lime' as const },
  { id: '43eaf053-1c4e-4d02-ba60-38264f47b356', value: 'WEB_CONVIDADA', label: "Webinário: convidada", position: 16, color: 'gray' as const },
  { id: '6081334c-86c0-4e9c-9d93-a1d6d7645aff', value: 'WEB_COMPARECEU', label: "Webinário: compareceu", position: 17, color: 'blue' as const },
  { id: '9f8a0288-3183-4003-b07e-79775f2a69cb', value: 'WEB_SAIU_ANTES_PITCH', label: "Webinário: saiu antes do pitch", position: 18, color: 'orange' as const },
  { id: 'c30e7744-e50a-4ef0-b175-a46648f5b026', value: 'WEB_VIU_PITCH', label: "Webinário: viu o pitch", position: 19, color: 'purple' as const },
  { id: '35b52e32-5526-4bd2-bc55-bd77025cf788', value: 'WEB_CLICOU_CHECKOUT', label: "Webinário: clicou no checkout", position: 20, color: 'red' as const },
  { id: '41b341ac-f3a9-4027-9e5c-a55f2240c69d', value: 'COM_DISPARO_ENVIADO', label: "Comercial: disparo enviado", position: 21, color: 'sky' as const },
  { id: '23e07e02-bcaa-447d-9a02-37fd6058e675', value: 'COM_RESPOSTA_RECEBIDA', label: "Comercial: resposta recebida", position: 22, color: 'green' as const },
  { id: '490d6114-efb9-4aa2-ba5d-6254565b9a90', value: 'COM_GANHO', label: "Comercial: ganho", position: 23, color: 'grass' as const },
  { id: '36d32f01-e13f-4dda-9eb4-aad93eebedaf', value: 'COM_PERDA', label: "Comercial: perda", position: 24, color: 'red' as const },
];

export default defineField({
  universalIdentifier: EVENTO_JORNADA_TIPO_FIELD_ID,
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: FieldType.SELECT,
  name: "tipo",
  label: "Tipo",
  description: "Tempo: primeiro. Escreve: sb.",
  icon: "IconTag",
  options: EVENTO_JORNADA_TIPO_OPTIONS,
  isNullable: true,
});
