// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_ETAPA_VENDA_FIELD_ID = 'b9f8e7bb-488c-4176-9384-047266d35566';

export const COMPRA_ETAPA_VENDA_OPTIONS = [
  { id: '749231f8-4600-4f39-887f-a7e6d36eff7f', value: 'FRONT', label: "Front", position: 0, color: 'blue' as const },
  { id: 'b489590b-241c-4dd5-8760-50197f485799', value: 'UPSELL', label: "Upsell", position: 1, color: 'sky' as const },
  { id: '3175415b-1b0d-4f55-9ba4-a4c06eaf89da', value: 'WEBINARIO', label: "Webinário", position: 2, color: 'purple' as const },
  { id: '294529db-46d0-4fea-9f46-2c1e2b5802fa', value: 'RECUPERACAO', label: "Recuperação", position: 3, color: 'orange' as const },
  { id: '3b5510a7-1792-441d-a98f-e3e8f3590ef3', value: 'COMERCIAL', label: "Comercial", position: 4, color: 'red' as const },
  { id: '01b54c72-3d97-4813-8a0b-2dc7aecc724c', value: 'METEORICO', label: "Meteórico", position: 5, color: 'amber' as const },
  { id: '531647cb-b2aa-4d1e-b23b-abfdc41d7939', value: 'SUPORTE', label: "Suporte", position: 6, color: 'sky' as const },
];

export default defineField({
  universalIdentifier: COMPRA_ETAPA_VENDA_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.SELECT,
  name: "etapaVenda",
  label: "Etapa da venda",
  description: "Qual time vendeu · Tempo: primeiro. Escreve: sb.",
  icon: "IconStairs",
  options: COMPRA_ETAPA_VENDA_OPTIONS,
  isNullable: true,
});
