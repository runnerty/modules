#!/usr/bin/env node
// Builds README.md from modules.json, and checks that the list is well formed.
//
//   node scripts/readme.mjs          writes README.md
//   node scripts/readme.mjs --check  fails when modules.json has a problem or README.md is not up to date
//
// No dependencies: the full format is modules.schema.json; this script checks what a reader relies on.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const list = JSON.parse(readFileSync(join(root, 'modules.json'), 'utf8'));
const KINDS = [
  ['triggers', 'Triggers', 'trigger'],
  ['executors', 'Executors', 'executor'],
  ['notifiers', 'Notifiers', 'notifier']
];

const problems = [];
if (list.format !== 1) problems.push(`format must be 1, it is ${JSON.stringify(list.format)}`);
const names = new Set();
for (const [key, , kind] of KINDS) {
  if (!Array.isArray(list[key])) {
    problems.push(`${key} must be a list`);
    continue;
  }
  for (const [index, module] of list[key].entries()) {
    const where = `${key}[${index}] ${module?.name ?? ''}`.trim();
    if (!new RegExp(`^@runnerty/${kind}-[a-z0-9][a-z0-9.-]*$`).test(module?.name ?? ''))
      problems.push(`${where}: name must be @runnerty/${kind}-…`);
    if (names.has(module.name)) problems.push(`${where}: listed twice`);
    names.add(module.name);
    for (const field of ['title', 'description', 'repository'])
      if (typeof module[field] !== 'string' || !module[field].trim()) problems.push(`${where}: ${field} is missing`);
    if (module.repository && !/^https:\/\/github\.com\/runnerty\/[A-Za-z0-9._-]+$/.test(module.repository))
      problems.push(`${where}: repository must be https://github.com/runnerty/…`);
    const majors = Object.entries(module.runnerty ?? {});
    if (majors.length === 0) problems.push(`${where}: runnerty must name at least one Runnerty major`);
    for (const [major, support] of majors) {
      if (!/^[1-9][0-9]*$/.test(major)) problems.push(`${where}: "${major}" is not a Runnerty major`);
      if (!support?.tag || !support?.range) problems.push(`${where}: runnerty.${major} needs tag and range`);
    }
  }
}
if (problems.length) {
  console.error(`modules.json has ${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

const cell = text => String(text).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
const supportOf = (module, major) => {
  const support = module.runnerty[major];
  if (!support) return '—';
  return `\`${cell(support.range)}\`${support.status && support.status !== 'stable' ? ` (${support.status})` : ''}`;
};
const majors = [...new Set(KINDS.flatMap(([key]) => list[key].flatMap(m => Object.keys(m.runnerty))))]
  .map(Number)
  .sort((a, b) => b - a);

let readme = `# Runnerty modules

A curated list of official [Runnerty](https://runnerty.io) modules.

The list is [\`modules.json\`](modules.json) (format: [\`modules.schema.json\`](modules.schema.json)): for each module,
what it does, where it lives and which Runnerty versions it supports. Tools read it (Runnerty Studio offers these
modules to add them to a project), and this README is generated from it: \`node scripts/readme.mjs\`.

To add or change a module, edit \`modules.json\`, run \`node scripts/readme.mjs\` and submit a pull request.

Columns *Runnerty N* give the versions of the module for that Runnerty major; — means it has none yet.
`;
for (const [key, title] of KINDS) {
  readme += `\n## ${title}\n\n| Module | What it does | ${majors.map(m => `Runnerty ${m}`).join(' | ')} |\n`;
  readme += `| :-- | :-- | ${majors.map(() => ':--').join(' | ')} |\n`;
  const modules = [...list[key]].sort((a, b) => a.title.localeCompare(b.title, 'en'));
  for (const module of modules) {
    const description = module.deprecated
      ? `**Deprecated:** ${module.deprecated} ${module.description}`
      : module.description;
    readme += `| [${cell(module.title)}](${module.repository}) | ${cell(description)} | ${majors
      .map(major => supportOf(module, String(major)))
      .join(' | ')} |\n`;
  }
}

const target = join(root, 'README.md');
if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== readme) {
    console.error('README.md is not up to date: run node scripts/readme.mjs');
    process.exit(1);
  }
  console.log(`modules.json: ${names.size} modules, no problems; README.md is up to date.`);
} else {
  writeFileSync(target, readme);
  console.log(`README.md written: ${names.size} modules.`);
}
