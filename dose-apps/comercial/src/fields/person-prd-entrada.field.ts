// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const PERSON_PRD_ENTRADA_FIELD_ID = 'df839a85-4363-4ffe-b688-b472d280f03b';

export const PERSON_PRD_ENTRADA_OPTIONS = [
  { id: '64c5ea96-51a0-4737-b26d-e907ba9d16b7', value: 'FRONT_37', label: "Front R$ 37 (curso, ebook, app)", position: 0, color: 'blue' as const },
  { id: 'a27cf485-9a84-4ae0-83f4-d6f3fecc3f82', value: 'UPSELL_DIETA_PERSONALIZADA', label: "Upsell Dieta Personalizada", position: 1, color: 'sky' as const },
  { id: '7790352f-836b-423d-b875-b3a71fbd3604', value: 'COMBO_RECUPERACAO', label: "Combo da recuperação", position: 2, color: 'orange' as const },
  { id: '77730772-4fe2-4669-9d48-f5b78d04afd1', value: 'THERMO_DOSE', label: "Thermo Dose", position: 3, color: 'red' as const },
  { id: '82e86c98-269f-46c5-bf36-57780849dfa2', value: 'DOSE_VIDA', label: "Dose Vida", position: 4, color: 'green' as const },
  { id: '0a49c60d-da9b-4517-a0d2-d55747bc0d27', value: 'ACOMP_90D', label: "Acompanhamento 90 dias (R$ 397)", position: 5, color: 'purple' as const },
  { id: 'b9827cad-c76f-4c41-a0a7-a5c814ee4fe4', value: 'ACOMP_90D_BASICO', label: "Acompanhamento 90 dias, degrau (R$ 127, sem dieta personalizada)", position: 6, color: 'iris' as const },
  { id: 'db34e3e8-9888-4731-954b-d1ad40aa1b98', value: 'ACOMP_30D', label: "Acompanhamento 30 dias (downsell R$ 147)", position: 7, color: 'plum' as const },
  { id: 'd55d767f-f368-4756-932b-7e7558f9fafa', value: 'CONSULTA_INDIVIDUAL', label: "Consulta individual (R$ 1.497 / 1.297 / 997)", position: 8, color: 'pink' as const },
  { id: 'd430da57-3cbe-4224-acc7-8fc6a105adfe', value: 'SUPER_COMBO', label: "Super Combo (R$ 197)", position: 9, color: 'amber' as const },
  { id: '2fe02fc2-9db9-45d5-ba30-6bad0a3ae5df', value: 'RITUAL_CHAS', label: "Ritual dos Chás (R$ 37, Instagram)", position: 10, color: 'turquoise' as const },
  { id: '52a27572-4447-445d-84e0-060fc935562b', value: 'FORMULA_MANIPULADOS', label: "Fórmula de Manipulados (R$ 97)", position: 11, color: 'yellow' as const },
  { id: '0e1b5eca-db91-4f56-87cb-a1c52cec9216', value: 'OUTRO', label: "Outro", position: 12, color: 'gray' as const },
];

export default defineField({
  universalIdentifier: PERSON_PRD_ENTRADA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: "prdEntrada",
  label: "Produto de entrada",
  description: "Produto do primeiro pagamento · Tempo: primeiro. Escreve: sb.",
  icon: "IconDoorEnter",
  options: PERSON_PRD_ENTRADA_OPTIONS,
  isNullable: true,
});
