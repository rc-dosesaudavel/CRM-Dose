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
  { id: 'a4091d63-62dc-4633-95a9-e3ac36f6056a', value: 'OUTRO', label: "Outro", position: 5, color: 'gray' as const },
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
