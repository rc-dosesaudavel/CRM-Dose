// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

export const OPPORTUNITY_COM_MOTIVO_PERDA_FIELD_ID = 'e50aa043-c981-4cc3-8786-c786af108746';

export const OPPORTUNITY_COM_MOTIVO_PERDA_OPTIONS = [
  { id: 'cc58611c-cbb0-4d2b-862e-e62b75e651ba', value: 'SEM_ORCAMENTO', label: "Sem orçamento", position: 0, color: 'red' as const, description: "Dono: Aquisição e quiz" },
  { id: 'b2d06508-6eaa-4daf-aeb8-848c372044f4', value: 'SEM_FIT', label: "Sem fit", position: 1, color: 'orange' as const, description: "Dono: Aquisição e quiz" },
  { id: 'a87b0e55-30f3-4ca7-a7bd-775a81a18c65', value: 'SEM_URGENCIA', label: "Sem urgência", position: 2, color: 'yellow' as const, description: "Dono: discurso comercial" },
  { id: '3a8dcf7a-6800-48a1-bf2b-be7de6cd21ff', value: 'SEM_AUTORIDADE', label: "Sem autoridade para decidir", position: 3, color: 'amber' as const, description: "Dono: discurso comercial" },
  { id: '45042c54-f614-4036-8af1-0381548fc8f8', value: 'ESCOLHEU_CONCORRENTE', label: "Escolheu concorrente", position: 4, color: 'purple' as const, description: "Dono: oferta" },
  { id: '46ac8a0b-28a8-4062-93e8-462834b00a39', value: 'SEM_RESPOSTA', label: "Sem resposta", position: 5, color: 'gray' as const, description: "Dono: cadência" },
  { id: '36e13a5d-4409-433c-94b6-2e5429cf173a', value: 'DADO_INVALIDO', label: "Dado inválido", position: 6, color: 'brown' as const, description: "Dono: formulário" },
  { id: 'caa5d79c-eeea-403c-9751-df78d7ad4ddb', value: 'JA_E_CLIENTE', label: "Já é cliente", position: 7, color: 'green' as const, description: "Dono: trava de oferta" },
  { id: '14185e8c-9018-4dbe-927a-58822ae2bd9c', value: 'SAUDE_SEM_OFERTA', label: "Condição de saúde sem oferta", position: 8, color: 'pink' as const, description: "Dono: regra de oferta; nunca registrar a condição" },
  { id: 'f1f69321-68f3-4a40-b131-4cb4e96e6a26', value: 'NAO_REGISTRADO', label: "Não registrado (só migração)", position: 9, color: 'gray' as const, description: "Dono: migração do GHL; não usar no dia a dia" },
];

export default defineField({
  universalIdentifier: OPPORTUNITY_COM_MOTIVO_PERDA_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.SELECT,
  name: "comMotivoPerda",
  label: "Motivo de perda",
  description: "Obrigatório na perda; cada motivo tem um dono · Tempo: atual. Escreve: crm.",
  icon: "IconMoodSad",
  options: OPPORTUNITY_COM_MOTIVO_PERDA_OPTIONS,
  isNullable: true,
});
