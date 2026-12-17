// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_PRODUTO_OFERTADO_FIELD_ID = '923d63e7-008d-4588-9027-8f8cb26468ed';

export const OPPORTUNITY_COM_PRODUTO_OFERTADO_OPTIONS = [
  { id: '8a88c8b0-1824-4c4f-8e65-9580050636f4', value: 'FRONT_37', label: "Front R$ 37 (curso, ebook, app)", position: 0, color: 'blue' as const },
  { id: 'ef4cfa06-2179-4774-acdc-149d4a95f34b', value: 'UPSELL_DIETA_PERSONALIZADA', label: "Upsell Dieta Personalizada", position: 1, color: 'sky' as const },
  { id: 'e2cc52c4-5f9b-46d2-98dd-8a58155758b0', value: 'COMBO_RECUPERACAO', label: "Combo da recuperação", position: 2, color: 'orange' as const },
  { id: 'a96dbe58-545b-4526-a9a3-8ecb9c9989fc', value: 'THERMO_DOSE', label: "Thermo Dose", position: 3, color: 'red' as const },
  { id: 'b03c60fd-8673-4b14-8c3e-159830aa765a', value: 'DOSE_VIDA', label: "Dose Vida", position: 4, color: 'green' as const },
  { id: '05d0a39f-9989-4bac-8cc0-1c5602f31019', value: 'ACOMP_90D', label: "Acompanhamento 90 dias (R$ 397)", position: 5, color: 'purple' as const },
  { id: '58c6d3d9-15c9-412a-a284-718114594a69', value: 'ACOMP_90D_BASICO', label: "Acompanhamento 90 dias, degrau (R$ 127, sem dieta personalizada)", position: 6, color: 'iris' as const },
  { id: 'f7e50e08-2888-4e83-9bcb-1e26cade8174', value: 'ACOMP_30D', label: "Acompanhamento 30 dias (downsell R$ 147)", position: 7, color: 'plum' as const },
  { id: 'afe5f4f5-df11-441c-b182-d4778055ce6b', value: 'CONSULTA_INDIVIDUAL', label: "Consulta individual (R$ 1.497 / 1.297 / 997)", position: 8, color: 'pink' as const },
  { id: 'c89b033c-eef1-4c16-9372-646866cc7c28', value: 'SUPER_COMBO', label: "Super Combo (R$ 197)", position: 9, color: 'amber' as const },
  { id: 'a75950d3-218f-4f89-bbad-9eefbc5166e7', value: 'RITUAL_CHAS', label: "Ritual dos Chás (R$ 37, Instagram)", position: 10, color: 'turquoise' as const },
  { id: '0d2e2ab0-f0bf-4b10-8af8-6022e0549c0b', value: 'FORMULA_MANIPULADOS', label: "Fórmula de Manipulados (R$ 97)", position: 11, color: 'yellow' as const },
  { id: '127e54d2-4163-498d-bb02-957613287365', value: 'OUTRO', label: "Outro", position: 12, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_PRODUTO_OFERTADO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.SELECT,
  name: "comProdutoOfertado",
  label: "Produto ofertado",
  description: "O produto do webinário que ela viu · Tempo: atual. Escreve: sb/crm.",
  icon: "IconPackage",
  options: OPPORTUNITY_COM_PRODUTO_OFERTADO_OPTIONS,
  isNullable: true,
});
