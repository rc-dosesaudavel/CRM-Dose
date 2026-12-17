// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  defineField,
} from 'twenty-sdk/define';
import { EVENTO_JORNADA_OBJECT_ID } from '../objects/evento-jornada.object';

export const EVENTO_JORNADA_FONTE_FIELD_ID = 'ab76cef2-d5b2-4e8b-8861-ff91d7b6f6d5';

export const EVENTO_JORNADA_FONTE_OPTIONS = [
  { id: 'ba3c2ed5-a8cc-491e-ae4f-ff335d083db4', value: 'INLEAD', label: "Inlead", position: 0, color: 'blue' as const },
  { id: '403ef631-25ac-4f99-b38c-c553e3f5b188', value: 'HOTMART', label: "Hotmart", position: 1, color: 'orange' as const },
  { id: 'e1db8581-2fbd-47bd-ab4f-832d438a9029', value: 'BRAIP', label: "Braip", position: 2, color: 'sky' as const },
  { id: 'cbd1bacd-9d3d-4283-aae1-56de51d5e44c', value: 'FORMULARIO_ANAMNESE', label: "Formulário da anamnese", position: 3, color: 'cyan' as const },
  { id: '51a0e757-2cf1-432a-961c-26957b969154', value: 'CADEMI', label: "Cademi", position: 4, color: 'turquoise' as const },
  { id: '50ab9eac-f1a9-435c-b4c5-6848919d0544', value: 'HOTWEBINAR', label: "HotWebinar", position: 5, color: 'purple' as const },
  { id: 'ed29c0fb-aa45-4b17-947d-bb30a37092c4', value: 'SENDFLOW', label: "SendFlow", position: 6, color: 'green' as const },
  { id: '2fe65178-ed30-42b9-8301-3cdc1693678b', value: 'MANYCHAT', label: "ManyChat", position: 7, color: 'pink' as const },
  { id: '59c62756-0d55-4af8-ad81-221250f44b1e', value: 'CHATWOOT', label: "Chatwoot", position: 8, color: 'iris' as const },
  { id: '0eb68f32-a9d8-4476-af10-031a71d03e00', value: 'GHL', label: "GHL", position: 9, color: 'amber' as const },
  { id: '340d25bf-aadb-47a6-b03e-9232a2ceb3cc', value: 'CRM', label: "CRM (Twenty)", position: 10, color: 'gray' as const },
  { id: 'dd9d6df4-582e-4477-9a2e-8344a6c57996', value: 'OUTRO', label: "Outro", position: 11, color: 'brown' as const },
];

export default defineField({
  universalIdentifier: EVENTO_JORNADA_FONTE_FIELD_ID,
  objectUniversalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  type: FieldType.SELECT,
  name: "fonte",
  label: "Fonte",
  description: "Tempo: primeiro. Escreve: sb.",
  icon: "IconPlug",
  options: EVENTO_JORNADA_FONTE_OPTIONS,
  isNullable: true,
});
