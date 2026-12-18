#!/usr/bin/env node
// Gera o app Twenty e o dicionário a partir de modelo/modelo-crm.json.
// Os UUIDs nascem aqui uma única vez e são gravados de volta no modelo:
// trocar um UUID faz o Twenty tratar o campo como novo e perder os dados.
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const MODEL_PATH = join(APP_DIR, 'modelo', 'modelo-crm.json');
const SRC_DIR = join(APP_DIR, 'src');
const DOCS_DIR = join(APP_DIR, '..', '..', 'docs', 'dose-comercial');
const HEADER = '// GERADO por scripts/gerar-modelo.mjs a partir de modelo/modelo-crm.json — não editar à mão.\n';
const STANDARD_OBJECTS = ['person', 'opportunity', 'company'];

const model = JSON.parse(readFileSync(MODEL_PATH, 'utf8'));
const written = new Set();
let newIdentifiers = 0;

const ensureId = (holder, key) => {
  if (!holder[key]) {
    holder[key] = randomUUID();
    newIdentifiers += 1;
  }
  return holder[key];
};

const toKebab = (value) => value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const toConstant = (value) => toKebab(value).replace(/-/g, '_').toUpperCase();
const quote = (value) => JSON.stringify(value ?? '');

const writeSource = (relativePath, content) => {
  const fullPath = join(SRC_DIR, relativePath);
  mkdirSync(dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, HEADER + content);
  written.add(fullPath);
};

const objectByKey = new Map(model.objetos.map((object) => [object.chave, object]));
const isStandard = (objectKey) => STANDARD_OBJECTS.includes(objectKey);

const fail = (message) => {
  console.error(`ERRO no modelo: ${message}`);
  process.exit(1);
};

// Validação do modelo antes de gerar qualquer arquivo.
const fieldKeys = new Set();
for (const field of model.campos) {
  const key = `${field.objeto}.${field.name}`;
  if (fieldKeys.has(key)) fail(`campo duplicado ${key}`);
  fieldKeys.add(key);
  if (!isStandard(field.objeto) && !objectByKey.has(field.objeto)) fail(`objeto desconhecido em ${key}`);
  if (!/^[a-z][a-zA-Z0-9]*$/.test(field.name)) fail(`nome inválido ${key} (use camelCase)`);
  if (['SELECT', 'MULTI_SELECT'].includes(field.tipo)) {
    if (!model.listas[field.lista]) fail(`lista "${field.lista}" não existe (${key})`);
    for (const option of model.listas[field.lista]) {
      if (!/^[A-Z][A-Z0-9_]*$/.test(option.value)) fail(`valor ${option.value} precisa ser MAIUSCULO_COM_UNDERLINE`);
    }
  }
}

const objectExpression = (objectKey) =>
  isStandard(objectKey)
    ? `STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.${objectKey}.universalIdentifier`
    : `${toConstant(objectKey)}_OBJECT_ID`;

const objectImport = (objectKey, fromFolder) =>
  isStandard(objectKey)
    ? ''
    : `import { ${toConstant(objectKey)}_OBJECT_ID } from '${fromFolder}/objects/${toKebab(objectKey)}.object';\n`;

const sdkImport = (names) => `import {\n${[...new Set(names)].sort().map((name) => `  ${name},`).join('\n')}\n} from 'twenty-sdk/define';\n`;

// Aplicação
const applicationId = ensureId(model.app, 'universalIdentifier');
writeSource(
  'application.config.ts',
  `import { defineApplication } from 'twenty-sdk/define';

export const APPLICATION_UNIVERSAL_IDENTIFIER = '${applicationId}';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: ${quote(model.app.displayName)},
  description: ${quote(model.app.description)},
});
`,
);

// Objetos próprios (só o campo título; os outros campos saem como defineField)
for (const object of model.objetos) {
  const constant = toConstant(object.chave);
  const objectId = ensureId(object, 'universalIdentifier');
  const titleId = ensureId(object, 'tituloUid');
  writeSource(
    `objects/${toKebab(object.chave)}.object.ts`,
    `import { defineObject, FieldType } from 'twenty-sdk/define';

export const ${constant}_OBJECT_ID = '${objectId}';
export const ${constant}_NAME_FIELD_ID = '${titleId}';

export default defineObject({
  universalIdentifier: ${constant}_OBJECT_ID,
  nameSingular: ${quote(object.nameSingular)},
  namePlural: ${quote(object.namePlural)},
  labelSingular: ${quote(object.labelSingular)},
  labelPlural: ${quote(object.labelPlural)},
  description: ${quote(object.descricao)},
  icon: ${quote(object.icon)},
  labelIdentifierFieldMetadataUniversalIdentifier: ${constant}_NAME_FIELD_ID,
  fields: [
    {
      universalIdentifier: ${constant}_NAME_FIELD_ID,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Nome',
      icon: 'IconAbc',
    },
  ],
});
`,
  );
  const menuId = ensureId(object, 'menuUid');
  writeSource(
    `navigation-menu-items/${toKebab(object.chave)}.navigation-menu-item.ts`,
    `import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
${objectImport(object.chave, '..')}
export default defineNavigationMenuItem({
  universalIdentifier: '${menuId}',
  position: ${object.posicaoMenu ?? 0},
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: ${constant}_OBJECT_ID,
});
`,
  );
}

// Campos simples
const fieldFile = (objectKey, name) => `${toKebab(objectKey)}-${toKebab(name)}.field`;
const fieldConstant = (objectKey, name) => `${toConstant(objectKey)}_${toConstant(name)}_FIELD_ID`;
const optionsConstant = (objectKey, name) => `${toConstant(objectKey)}_${toConstant(name)}_OPTIONS`;

for (const field of model.campos) {
  const fieldId = ensureId(field, 'universalIdentifier');
  const constant = fieldConstant(field.objeto, field.name);
  const isSelect = ['SELECT', 'MULTI_SELECT'].includes(field.tipo);
  const imports = ['defineField', 'FieldType'];
  if (isStandard(field.objeto)) imports.push('STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS');

  let optionsBlock = '';
  if (isSelect) {
    field.opcaoUids ??= {};
    const options = model.listas[field.lista].map((option, index) => {
      const optionId = ensureId(field.opcaoUids, option.value);
      const description = option.descricao ? `, description: ${quote(option.descricao)}` : '';
      return `  { id: '${optionId}', value: '${option.value}', label: ${quote(option.label)}, position: ${index}, color: '${option.color}' as const${description} },`;
    });
    optionsBlock = `\nexport const ${optionsConstant(field.objeto, field.name)} = [\n${options.join('\n')}\n];\n`;
  }

  const description = [field.regra, `Tempo: ${field.tempo}. Escreve: ${field.escreve}.`].filter(Boolean).join(' · ');
  const extra = [];
  if (isSelect) extra.push(`  options: ${optionsConstant(field.objeto, field.name)},`);
  if (field.tipo === 'BOOLEAN') extra.push('  defaultValue: false,');
  else extra.push('  isNullable: true,');
  if (field.padrao) extra.push(`  defaultValue: "'${field.padrao}'",`);
  if (field.unico) extra.push('  isUnique: true,');

  writeSource(
    `fields/${fieldFile(field.objeto, field.name)}.ts`,
    `${sdkImport(imports)}${objectImport(field.objeto, '..')}
export const ${constant} = '${fieldId}';
${optionsBlock}
export default defineField({
  universalIdentifier: ${constant},
  objectUniversalIdentifier: ${objectExpression(field.objeto)},
  type: FieldType.${field.tipo},
  name: ${quote(field.name)},
  label: ${quote(field.label)},
  description: ${quote(description.slice(0, 255))},
  icon: ${quote(field.icon)},
${extra.join('\n')}
});
`,
  );
}

// Relações (lado MANY_TO_ONE no objeto de origem, ONE_TO_MANY no destino)
for (const relation of model.relacoes) {
  const forwardId = ensureId(relation, 'universalIdentifier');
  const inverseId = ensureId(relation, 'inversoUid');
  const forwardConstant = fieldConstant(relation.de, relation.name);
  const inverseConstant = fieldConstant(relation.para, relation.inversoName);
  const forwardFile = fieldFile(relation.de, relation.name);
  const standardImport = [relation.de, relation.para].some(isStandard) ? ['STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS'] : [];
  const bothObjectImports = objectImport(relation.de, '..') + objectImport(relation.para, '..');

  writeSource(
    `fields/${forwardFile}.ts`,
    `${sdkImport(['defineField', 'FieldType', 'OnDeleteAction', 'RelationType', ...standardImport])}${bothObjectImports}
export const ${forwardConstant} = '${forwardId}';
export const ${inverseConstant} = '${inverseId}';

export default defineField({
  universalIdentifier: ${forwardConstant},
  objectUniversalIdentifier: ${objectExpression(relation.de)},
  type: FieldType.RELATION,
  name: ${quote(relation.name)},
  label: ${quote(relation.label)},
  icon: ${quote(relation.icon)},
  relationTargetObjectMetadataUniversalIdentifier: ${objectExpression(relation.para)},
  relationTargetFieldMetadataUniversalIdentifier: ${inverseConstant},
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: '${relation.name}Id',
  },
});
`,
  );
  writeSource(
    `fields/${fieldFile(relation.para, relation.inversoName)}.ts`,
    `${sdkImport(['defineField', 'FieldType', 'RelationType', ...standardImport])}${bothObjectImports}import { ${forwardConstant}, ${inverseConstant} } from './${forwardFile}';

export default defineField({
  universalIdentifier: ${inverseConstant},
  objectUniversalIdentifier: ${objectExpression(relation.para)},
  type: FieldType.RELATION,
  name: ${quote(relation.inversoName)},
  label: ${quote(relation.inversoLabel)},
  icon: ${quote(relation.inversoIcon)},
  relationTargetObjectMetadataUniversalIdentifier: ${objectExpression(relation.de)},
  relationTargetFieldMetadataUniversalIdentifier: ${forwardConstant},
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
`,
  );
}

// Referência a um campo (do modelo, título de objeto próprio, relação ou campo padrão do Twenty)
const fieldReference = (objectKey, name) => {
  const field = model.campos.find((candidate) => candidate.objeto === objectKey && candidate.name === name);
  if (field) return { expression: fieldConstant(objectKey, name), importLine: `import { ${fieldConstant(objectKey, name)} } from '../fields/${fieldFile(objectKey, name)}';\n` };
  const forward = model.relacoes.find((relation) => relation.de === objectKey && relation.name === name);
  if (forward) return { expression: fieldConstant(objectKey, name), importLine: `import { ${fieldConstant(objectKey, name)} } from '../fields/${fieldFile(objectKey, name)}';\n` };
  if (!isStandard(objectKey) && name === 'name') {
    const constant = `${toConstant(objectKey)}_NAME_FIELD_ID`;
    return { expression: constant, importLine: `import { ${constant} } from '../objects/${toKebab(objectKey)}.object';\n` };
  }
  if (isStandard(objectKey)) {
    return { expression: `STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.${objectKey}.fields.${name}.universalIdentifier`, importLine: '' };
  }
  fail(`view usa campo desconhecido ${objectKey}.${name}`);
};

// Regras de validação
for (const rule of model.regras) {
  const ruleId = ensureId(rule, 'universalIdentifier');
  const errorField = rule.campoErro ? fieldReference(rule.objeto, rule.campoErro) : null;
  const imports = ['defineValidationRule'];
  if (isStandard(rule.objeto)) imports.push('STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS');
  writeSource(
    `validation-rules/${toKebab(rule.chave)}.validation-rule.ts`,
    `${sdkImport(imports)}${objectImport(rule.objeto, '..')}${errorField?.importLine ?? ''}
export default defineValidationRule({
  universalIdentifier: '${ruleId}',
  objectUniversalIdentifier: ${objectExpression(rule.objeto)},
  name: ${quote(rule.nome)},
  expression: ${quote(rule.expressao)},
  message: ${quote(rule.mensagem)},${errorField ? `\n  errorFieldUniversalIdentifier: ${errorField.expression},` : ''}
});
`,
  );
}

// Views
for (const view of model.views) {
  const viewId = ensureId(view, 'universalIdentifier');
  view.campoUids ??= {};
  const references = view.campos.map((name) => fieldReference(view.objeto, name));
  const importLines = new Set(references.map((reference) => reference.importLine).filter(Boolean));
  const imports = ['defineView', 'ViewType'];
  const usesStandard = isStandard(view.objeto);
  if (usesStandard) imports.push('STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS');

  const fields = view.campos.map((name, index) => {
    const viewFieldId = ensureId(view.campoUids, name);
    return `    { universalIdentifier: '${viewFieldId}', fieldMetadataUniversalIdentifier: ${references[index].expression}, position: ${index}, isVisible: true, size: ${index === 0 ? 220 : 160} },`;
  });

  let groupBlock = '';
  if (view.tipo === 'KANBAN') {
    const groupField = model.campos.find((field) => field.objeto === view.objeto && field.name === view.agruparPor);
    if (!groupField || groupField.tipo !== 'SELECT') fail(`kanban ${view.chave} precisa agrupar por um SELECT do modelo`);
    importLines.add(`import { ${fieldConstant(view.objeto, view.agruparPor)}, ${optionsConstant(view.objeto, view.agruparPor)} } from '../fields/${fieldFile(view.objeto, view.agruparPor)}';\n`);
    view.grupoUids ??= {};
    const groups = model.listas[groupField.lista].map((option, index) => {
      const groupId = ensureId(view.grupoUids, option.value);
      return `    { universalIdentifier: '${groupId}', fieldValue: ${optionsConstant(view.objeto, view.agruparPor)}[${index}].value, position: ${index}, isVisible: true },`;
    });
    groupBlock = `  mainGroupByFieldMetadataUniversalIdentifier: ${fieldConstant(view.objeto, view.agruparPor)},\n  groups: [\n${groups.join('\n')}\n  ],\n`;
  }

  writeSource(
    `views/${toKebab(view.chave)}.view.ts`,
    `${sdkImport(imports)}${objectImport(view.objeto, '..')}${[...importLines].join('')}
export default defineView({
  universalIdentifier: '${viewId}',
  name: ${quote(view.nome)},
  objectUniversalIdentifier: ${objectExpression(view.objeto)},
  type: ViewType.${view.tipo},
  icon: ${quote(view.icon)},
  position: 0,
  fields: [
${fields.join('\n')}
  ],
${groupBlock}});
`,
  );
}

// Dicionário em Markdown, gerado do mesmo modelo
const objectLabel = (objectKey) =>
  ({ person: 'Pessoa (lead)', opportunity: 'Oportunidade', company: 'Empresa' })[objectKey] ?? objectByKey.get(objectKey).labelSingular;
const lines = [
  '# Dicionário do CRM Comercial',
  '',
  `> Gerado de \`dose-apps/comercial/modelo/modelo-crm.json\` (versão ${model.versao}, ${model.atualizadoEm}). Não edite este arquivo: edite o modelo e rode \`node scripts/gerar-modelo.mjs\`.`,
  '',
  'Tempo do dado: **primeiro** grava só se vazio · **atual** sempre sobrescreve · **acumulado** soma sem remover.',
  'Quem escreve: **sb** integração a partir do Supabase · **crm** pessoa no CRM · **sb→crm** criado pela integração e ajustável no CRM · **n8n** integração direta de outra plataforma (Chatwoot, GHL).',
  '',
];
for (const objectKey of [...new Set(model.campos.map((field) => field.objeto))]) {
  lines.push(`## ${objectLabel(objectKey)}`, '');
  const categories = [...new Set(model.campos.filter((field) => field.objeto === objectKey).map((field) => field.categoria))];
  for (const category of categories) {
    lines.push(`### ${category}`, '', '| Campo (API) | Rótulo | Tipo | Tempo | Escreve | Regra |', '|---|---|---|---|---|---|');
    for (const field of model.campos.filter((candidate) => candidate.objeto === objectKey && candidate.categoria === category)) {
      const type = field.lista ? `${field.tipo} (\`${field.lista}\`)` : field.tipo;
      lines.push(`| \`${field.name}\` | ${field.label} | ${type} | ${field.tempo} | ${field.escreve} | ${(field.regra || '').replace(/\|/g, '/')} |`);
    }
    lines.push('');
  }
}
lines.push('## Relações', '', '| De | Campo | Para | Campo inverso |', '|---|---|---|---|');
for (const relation of model.relacoes) {
  lines.push(`| ${objectLabel(relation.de)} | \`${relation.name}\` | ${objectLabel(relation.para)} | \`${relation.inversoName}\` |`);
}
lines.push('', '## Regras de validação', '', '| Objeto | Regra | Expressão |', '|---|---|---|');
for (const rule of model.regras) {
  lines.push(`| ${objectLabel(rule.objeto)} | ${rule.nome} | \`${rule.expressao.replace(/\|/g, '/')}\` |`);
}
lines.push('', '## Listas', '');
for (const [listName, options] of Object.entries(model.listas)) {
  lines.push(`- **${listName}:** ${options.map((option) => `\`${option.value}\` (${option.label})`).join(' · ')}`);
}
lines.push('');
mkdirSync(DOCS_DIR, { recursive: true });
writeFileSync(join(DOCS_DIR, '02-dicionario-crm.md'), lines.join('\n'));

// Arquivos gerados antes e que o modelo não produz mais: só avisar.
// Apagar um campo no Twenty apaga os dados; desative no CRM antes de tirar do modelo.
const stale = [];
const walk = (directory) => {
  if (!existsSync(directory)) return;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (readFileSync(path, 'utf8').startsWith(HEADER) && !written.has(path)) stale.push(path);
  }
};
walk(SRC_DIR);

writeFileSync(MODEL_PATH, `${JSON.stringify(model, null, 2)}\n`);
console.log(`OK: ${written.size} arquivos gerados, ${newIdentifiers} UUID(s) novos gravados no modelo.`);
if (stale.length > 0) {
  console.warn(`ATENÇÃO: ${stale.length} arquivo(s) gerado(s) que o modelo não produz mais (não apagados):`);
  for (const path of stale) console.warn(`  - ${path}`);
}
