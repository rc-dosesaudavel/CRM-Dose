// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_PRD_COMPRADO_FIELD_ID = '634f9db3-e2bc-4054-a71c-b7b338167d85';

export const PERSON_PRD_COMPRADO_OPTIONS = [
  { id: '97fb7e79-7f0d-42e8-8f15-e9ed9042bf91', value: 'FRONT_37', label: "Front R$ 37 (curso, ebook, app)", position: 0, color: 'blue' as const },
  { id: 'bd3da368-afe1-4658-8488-4d12bd4d64e7', value: 'UPSELL_DIETA_PERSONALIZADA', label: "Upsell Dieta Personalizada", position: 1, color: 'sky' as const },
  { id: '615995bf-2aeb-436f-ac02-2447d47062fd', value: 'COMBO_RECUPERACAO', label: "Combo da recuperação", position: 2, color: 'orange' as const },
  { id: 'f7a2b355-eb66-4623-8655-cdacaf21e4c8', value: 'THERMO_DOSE', label: "Thermo Dose", position: 3, color: 'red' as const },
  { id: 'efeffa64-8dda-40cd-8a8d-037e8ed6afba', value: 'DOSE_VIDA', label: "Dose Vida", position: 4, color: 'green' as const },
  { id: 'f3adc536-a7d5-455b-b3ae-951875b5a7ab', value: 'ACOMP_90D', label: "Acompanhamento 90 dias (R$ 397)", position: 5, color: 'purple' as const },
  { id: '55c5f6b7-2ef8-4159-a123-4aa9e4454481', value: 'ACOMP_90D_BASICO', label: "Acompanhamento 90 dias, degrau (R$ 127, sem dieta personalizada)", position: 6, color: 'iris' as const },
  { id: '6c4eaa72-ca1a-4e97-a59e-cad109c46c8b', value: 'ACOMP_30D', label: "Acompanhamento 30 dias (downsell R$ 147)", position: 7, color: 'plum' as const },
  { id: '1dca48b0-3531-417d-af96-2baff6a3c59c', value: 'CONSULTA_INDIVIDUAL', label: "Consulta individual (R$ 1.497 / 1.297 / 997)", position: 8, color: 'pink' as const },
  { id: '495b9fbb-0a43-4092-bdae-62159711c485', value: 'SUPER_COMBO', label: "Super Combo (R$ 197)", position: 9, color: 'amber' as const },
  { id: '87150d24-1a36-4f38-a31c-68e1e2bbe475', value: 'RITUAL_CHAS', label: "Ritual dos Chás (R$ 37, Instagram)", position: 10, color: 'turquoise' as const },
  { id: 'a132f55b-75a7-43fe-99a9-8dcedf814afc', value: 'FORMULA_MANIPULADOS', label: "Fórmula de Manipulados (R$ 97)", position: 11, color: 'yellow' as const },
  { id: '05742bcd-c215-4cf2-8304-46360cff12e0', value: 'OUTRO', label: "Outro", position: 12, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: PERSON_PRD_COMPRADO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.MULTI_SELECT,
  name: "prdComprado",
  label: "Produtos comprados",
  description: "Nunca perde item; base do LTV · Tempo: acumulado. Escreve: sb.",
  icon: "IconPackages",
  options: PERSON_PRD_COMPRADO_OPTIONS,
  isNullable: true,
});
