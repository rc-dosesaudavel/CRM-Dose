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
  { id: '1f6bb318-af19-4ed0-806e-387e6285472e', value: 'OUTRO', label: "Outro", position: 5, color: 'gray' as const },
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
