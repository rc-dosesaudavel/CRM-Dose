// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { COMPRA_OBJECT_ID } from '../objects/compra.object';

export const COMPRA_PRODUTO_FIELD_ID = '5644f0c4-1073-4fd9-badb-179fcbfaee4c';

export const COMPRA_PRODUTO_OPTIONS = [
  { id: '03d9fd45-c0a9-41aa-bdf3-80e9eb8b305f', value: 'FRONT_37', label: "Front R$ 37 (curso, ebook, app)", position: 0, color: 'blue' as const },
  { id: '041bac09-daea-4d10-8966-158e320bd200', value: 'UPSELL_DIETA_PERSONALIZADA', label: "Upsell Dieta Personalizada", position: 1, color: 'sky' as const },
  { id: '94c957d3-6c63-46ad-9a97-80b7c389da1a', value: 'COMBO_RECUPERACAO', label: "Combo da recuperação", position: 2, color: 'orange' as const },
  { id: 'f58c294e-ffe3-4819-98cf-5b3f638833d2', value: 'THERMO_DOSE', label: "Thermo Dose", position: 3, color: 'red' as const },
  { id: 'eb0688a6-0837-4c5e-ae34-e6ad76ca14cf', value: 'DOSE_VIDA', label: "Dose Vida", position: 4, color: 'green' as const },
  { id: '67d1d02b-7ead-434a-96b5-4335d42dbdc5', value: 'ACOMP_90D', label: "Acompanhamento 90 dias (R$ 397)", position: 5, color: 'purple' as const },
  { id: '80b547f3-d0d3-4b47-a115-a5534580dc0d', value: 'ACOMP_90D_BASICO', label: "Acompanhamento 90 dias, degrau (R$ 127, sem dieta personalizada)", position: 6, color: 'iris' as const },
  { id: '58caf72d-2c04-44a6-a2d5-4f7ba7c5d2df', value: 'ACOMP_30D', label: "Acompanhamento 30 dias (downsell R$ 147)", position: 7, color: 'plum' as const },
  { id: '2d4312fc-1e07-4ea4-b525-85e7399aa32c', value: 'CONSULTA_INDIVIDUAL', label: "Consulta individual (R$ 1.497 / 1.297 / 997)", position: 8, color: 'pink' as const },
  { id: 'a482b58f-a003-4cd4-970e-d567bb0af238', value: 'SUPER_COMBO', label: "Super Combo (R$ 197)", position: 9, color: 'amber' as const },
  { id: 'cf3da0ce-cf19-44d0-b37c-7f16ae7682fc', value: 'RITUAL_CHAS', label: "Ritual dos Chás (R$ 37, Instagram)", position: 10, color: 'turquoise' as const },
  { id: '53913853-d5a3-4a02-a0dd-686719118d53', value: 'FORMULA_MANIPULADOS', label: "Fórmula de Manipulados (R$ 97)", position: 11, color: 'yellow' as const },
  { id: 'a4091d63-62dc-4633-95a9-e3ac36f6056a', value: 'OUTRO', label: "Outro", position: 12, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: COMPRA_PRODUTO_FIELD_ID,
  objectUniversalIdentifier: COMPRA_OBJECT_ID,
  type: FieldType.SELECT,
  name: "produto",
  label: "Produto",
  description: "Tempo: primeiro. Escreve: sb.",
  icon: "IconPackage",
  options: COMPRA_PRODUTO_OPTIONS,
  isNullable: true,
});
