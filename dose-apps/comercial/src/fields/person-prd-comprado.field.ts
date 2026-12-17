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
  { id: '05742bcd-c215-4cf2-8304-46360cff12e0', value: 'OUTRO', label: "Outro", position: 5, color: 'gray' as const },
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
