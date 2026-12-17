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
  { id: '0e1b5eca-db91-4f56-87cb-a1c52cec9216', value: 'OUTRO', label: "Outro", position: 5, color: 'gray' as const },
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
