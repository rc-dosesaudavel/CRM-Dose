// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_PRD_ATIVO_FIELD_ID = 'dcdcfdd5-9e29-4efd-a386-d0455b8ac3a3';

export const PERSON_PRD_ATIVO_OPTIONS = [
  { id: 'd3e6b4ab-e48f-4ea6-9ddd-bd7b67702071', value: 'FRONT_37', label: "Front R$ 37 (curso, ebook, app)", position: 0, color: 'blue' as const },
  { id: '862df8ec-80ec-41e1-93ae-1ecdb56aa769', value: 'UPSELL_DIETA_PERSONALIZADA', label: "Upsell Dieta Personalizada", position: 1, color: 'sky' as const },
  { id: '820ca441-8649-4899-835e-040c0a94bfd5', value: 'COMBO_RECUPERACAO', label: "Combo da recuperação", position: 2, color: 'orange' as const },
  { id: '399ba6e9-7fd5-4b09-93b5-b1f3001fa5b1', value: 'THERMO_DOSE', label: "Thermo Dose", position: 3, color: 'red' as const },
  { id: 'e601f5e6-c573-459b-8f80-2802f362dbd4', value: 'DOSE_VIDA', label: "Dose Vida", position: 4, color: 'green' as const },
  { id: 'd99a193e-85c3-4bb6-aa5e-875b04fab5c7', value: 'ACOMP_90D', label: "Acompanhamento 90 dias (R$ 397)", position: 5, color: 'purple' as const },
  { id: '25ed1aaf-c8ab-4a97-8d0a-4723592ee377', value: 'ACOMP_90D_BASICO', label: "Acompanhamento 90 dias, degrau (R$ 127, sem dieta personalizada)", position: 6, color: 'iris' as const },
  { id: 'd7a2658e-eb5a-4c69-b66b-c4a5d39a3ba5', value: 'ACOMP_30D', label: "Acompanhamento 30 dias (downsell R$ 147)", position: 7, color: 'plum' as const },
  { id: 'aae8ae8e-e3ad-4ca3-8885-ceb6755b4451', value: 'CONSULTA_INDIVIDUAL', label: "Consulta individual (R$ 1.497 / 1.297 / 997)", position: 8, color: 'pink' as const },
  { id: '154ddd82-a0ac-4d93-89cf-61a571ebf780', value: 'SUPER_COMBO', label: "Super Combo (R$ 197)", position: 9, color: 'amber' as const },
  { id: 'd9279b8f-d3db-4e93-a2bf-2dc5a658d718', value: 'RITUAL_CHAS', label: "Ritual dos Chás (R$ 37, Instagram)", position: 10, color: 'turquoise' as const },
  { id: '865ac24d-57af-4bb2-a530-310f4f931841', value: 'FORMULA_MANIPULADOS', label: "Fórmula de Manipulados (R$ 97)", position: 11, color: 'yellow' as const },
  { id: '1f6bb318-af19-4ed0-806e-387e6285472e', value: 'OUTRO', label: "Outro", position: 12, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: PERSON_PRD_ATIVO_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.MULTI_SELECT,
  name: "prdAtivo",
  label: "Produtos ativos",
  description: "Perde item em reembolso ou expiração; decide a comunicação · Tempo: atual. Escreve: sb.",
  icon: "IconPackage",
  options: PERSON_PRD_ATIVO_OPTIONS,
  isNullable: true,
});
