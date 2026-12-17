// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.
import { defineObject, FieldType } from 'twenty-sdk/define';

export const EVENTO_JORNADA_OBJECT_ID = '6b8b76f9-5b1f-48c0-a8b6-0aec7b13cb3f';
export const EVENTO_JORNADA_NAME_FIELD_ID = '2064e563-b641-46c8-a4d8-8b4c6f53a183';

export default defineObject({
  universalIdentifier: EVENTO_JORNADA_OBJECT_ID,
  nameSingular: "eventoJornada",
  namePlural: "eventosJornada",
  labelSingular: "Evento da jornada",
  labelPlural: "Eventos da jornada",
  description: "Um fato observável da jornada da lead (quiz, compra, anamnese, acesso, webinário, comercial)",
  icon: "IconTimeline",
  labelIdentifierFieldMetadataUniversalIdentifier: EVENTO_JORNADA_NAME_FIELD_ID,
  fields: [
    {
      universalIdentifier: EVENTO_JORNADA_NAME_FIELD_ID,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc',
    },
  ],
});
