// The reference of the libraries, generated from their source: for every
// global class and interface its public methods with parameters, types,
// defaults and ABAP Doc. Shared by generate:reference and check:reference.

import fs from 'node:fs';
import path from 'node:path';
import { abaplint } from './abap.mjs';
import { DOCS } from './pages.mjs';

export const START = '<!-- generated:start - written by npm run generate:reference, do not edit -->';
export const END = '<!-- generated:end -->';
export const REFERENCE = path.join(DOCS, 'reference');

const S = abaplint.Statements;

// The ABAP Doc right above a row: { text, params: { name: text }, raising: { name: text } }
function abapDoc(rows, row) {
  const lines = [];
  for (let r = row - 2; r >= 0; r--) {
    const t = rows[r].trim();
    if (!t.startsWith('"!')) break;
    lines.unshift(t.replace(/^"!\s?/, ''));
  }
  const doc = { text: [], params: {}, raising: {} };
  let current = doc.text;
  for (const line of lines) {
    const tag = /^@(parameter|raising|exception)\s+(\w+)\s*\|?\s*(.*)$/.exec(line);
    if (tag) {
      const map = tag[1] === 'parameter' ? doc.params : doc.raising;
      map[tag[2].toLowerCase()] = [tag[3]];
      current = map[tag[2].toLowerCase()];
    } else {
      current.push(line);
    }
  }
  const join = (l) => l.join(' ').replace(/\s+/g, ' ').trim();
  return {
    text: join(doc.text),
    params: Object.fromEntries(Object.entries(doc.params).map(([k, v]) => [k, join(v)])),
    raising: Object.fromEntries(Object.entries(doc.raising).map(([k, v]) => [k, join(v)])),
  };
}

const PARAM = /^(?:(VALUE|REFERENCE)\((\w+)\)|(\w+))\s+((?:TYPE|LIKE)\s+.*?)(?:\s+DEFAULT\s+(.+?))?(\s+OPTIONAL)?$/i;

// The parameters of a METHODS statement, in their order.
function parameters(statement) {
  const result = [];
  const sections = [
    ['importing', abaplint.Expressions.MethodDefImporting],
    ['exporting', abaplint.Expressions.MethodDefExporting],
    ['changing', abaplint.Expressions.MethodDefChanging],
    ['returning', abaplint.Expressions.MethodDefReturning],
  ];
  for (const [kind, expr] of sections) {
    for (const section of statement.findDirectExpressions(expr)) {
      const text = section.concatTokens();
      const params = section.findAllExpressions(abaplint.Expressions.MethodParam).map((p) => p.concatTokens());
      if (kind === 'returning' && params.length === 0) params.push(text.replace(/^RETURNING\s+/i, ''));
      let from = 0;
      for (const p of params) {
        const at = text.indexOf(p, from);
        from = at + p.length;
        const optional = /^\s+OPTIONAL\b/i.test(text.slice(from));
        const m = PARAM.exec(p.trim());
        if (!m) { result.push({ kind, name: p, type: '', default: '', optional }); continue; }
        result.push({
          kind,
          name: (m[2] ?? m[3]).toLowerCase(),
          type: m[4].replace(/^TYPE\s+/i, ''),
          default: m[5] ?? '',
          optional: optional || Boolean(m[6]),
        });
      }
    }
  }
  return result;
}

function raising(statement) {
  const section = statement.findDirectExpression(abaplint.Expressions.MethodDefRaising);
  if (!section) return [];
  return section.concatTokens().replace(/^RAISING\s+/i, '').split(/\s+/).filter((t) => !/^RESUMABLE$/i.test(t)).map((t) => t.replace(/^RESUMABLE\((\w+)\)$/i, '$1').toLowerCase());
}

// A class or interface of a library: name, ABAP Doc, interfaces, methods.
export function describe(obj) {
  const file = obj.getMainABAPFile();
  const rows = file.getRawRows();
  const isInterface = obj.getType() === 'INTF';
  const result = { name: obj.getName().toLowerCase(), type: obj.getType(), file: path.basename(file.getFilename()), doc: '', interfaces: [], methods: [], superclass: '' };
  let section = isInterface ? 'public' : '';
  let inDefinition = false;
  for (const st of file.getStatements()) {
    const s = st.get();
    if (s instanceof S.ClassDefinition || s instanceof S.Interface) {
      if (st.findFirstExpression(abaplint.Expressions.ClassName)?.concatTokens().toLowerCase() === result.name
          || st.findFirstExpression(abaplint.Expressions.InterfaceName)?.concatTokens().toLowerCase() === result.name) {
        inDefinition = true;
        result.doc = abapDoc(rows, st.getStart().getRow()).text;
        const sup = st.findFirstExpression(abaplint.Expressions.SuperClassName);
        if (sup) result.superclass = sup.concatTokens().toLowerCase();
      }
      continue;
    }
    if (s instanceof S.EndClass || s instanceof S.EndInterface) { inDefinition = false; continue; }
    if (!inDefinition) continue;
    if (s instanceof S.Public) { section = 'public'; continue; }
    if (s instanceof S.Protected) { section = 'protected'; continue; }
    if (s instanceof S.Private) { section = 'private'; continue; }
    if (section !== 'public') continue;
    if (s instanceof S.InterfaceDef) {
      result.interfaces.push(st.findFirstExpression(abaplint.Expressions.InterfaceName).concatTokens().toLowerCase());
      continue;
    }
    if (!(s instanceof S.MethodDef)) continue;
    const text = st.concatTokens();
    if (/\bFOR\s+TESTING\b/i.test(text)) continue;
    const name = st.findFirstExpression(abaplint.Expressions.MethodName).concatTokens().toLowerCase();
    const doc = abapDoc(rows, st.getStart().getRow());
    result.methods.push({
      name,
      static: /^CLASS-METHODS\b/i.test(text),
      abstract: /\bABSTRACT\b/i.test(text),
      redefinition: /\bREDEFINITION\b/i.test(text),
      doc: doc.text,
      parameters: parameters(st).map((p) => ({ ...p, doc: doc.params[p.name] ?? '' })),
      raising: raising(st).map((r) => ({ name: r, doc: doc.raising[r] ?? '' })),
    });
  }
  return result;
}

// the id VitePress gives a heading
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\|/g, '\\|');
const code = (t) => (t.includes('`') ? `\`\` ${t} \`\`` : `\`${t}\``).replace(/\|/g, '\\|');

export function pageBody(lib, pin, d) {
  const out = [];
  const source = `${pin.repository}/blob/${pin.commit}/src/${d.file}`;
  out.push(`${d.type === 'INTF' ? 'Interface' : 'Class'} of [${lib}](/${lib}/) at \`${pin.commit.slice(0, 7)}\` - source: [${d.file}](${source})`);
  out.push('');
  if (d.doc) { out.push(esc(d.doc)); out.push(''); }
  if (d.superclass) { out.push(`Inherits from \`${d.superclass}\`.`); out.push(''); }
  if (d.interfaces.length) { out.push(`Implements ${d.interfaces.map((i) => `\`${i}\``).join(', ')}.`); out.push(''); }
  const methods = d.methods.filter((m) => !m.redefinition);
  if (methods.length === 0) {
    out.push('No public methods of its own.');
    out.push('');
    return out.join('\n');
  }
  out.push('## Methods');
  out.push('');
  out.push('| Method | |');
  out.push('| --- | --- |');
  for (const m of methods) out.push(`| [\`${m.name}\`](#${slug(m.name)}) | ${esc(m.doc.split(/(?<=\.)\s/)[0] || '')} |`);
  out.push('');
  for (const m of methods) {
    out.push(`### ${m.name}`);
    out.push('');
    const kind = [m.static ? 'Static method' : 'Instance method', m.abstract ? 'abstract' : ''].filter(Boolean).join(', ');
    out.push(`*${kind}.*${m.doc ? ` ${esc(m.doc)}` : ''}`);
    out.push('');
    if (m.parameters.length) {
      out.push('| Parameter | Kind | Type | Default | Description |');
      out.push('| --- | --- | --- | --- | --- |');
      for (const p of m.parameters) {
        const def = p.default ? code(p.default) : (p.optional ? 'optional' : '');
        out.push(`| \`${p.name}\` | ${p.kind} | ${p.type ? code(p.type) : ''} | ${def} | ${esc(p.doc)} |`);
      }
      out.push('');
    }
    if (m.raising.length) {
      out.push(`Raises ${m.raising.map((r) => `\`${r.name}\`${r.doc ? ` - ${esc(r.doc)}` : ''}`).join('; ')}.`);
      out.push('');
    }
  }
  return out.join('\n');
}

const wrap = (body, start = START) => `${start}\n\n::: v-pre\n\n${body.trimEnd()}\n\n:::\n\n${END}`;

// Puts the generated part of a page between its markers; a page that does
// not exist yet gets its heading and the markers.
export function withGenerated(existing, heading, body, start = START) {
  const block = wrap(body, start);
  if (existing === undefined) return `# ${heading}\n\n${block}\n`;
  const a = existing.indexOf(start);
  const b = existing.indexOf(END);
  if (a < 0 || b < a) throw new Error(`the markers of ${heading} are missing`);
  return existing.slice(0, a) + block + existing.slice(b + END.length);
}

// Every file of the reference as it should be: { relative path: text }
export function expectedReference(reg, pins, read = (rel) => {
  const file = path.join(REFERENCE, rel);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined;
}) {
  const files = {};
  const sidebar = [];
  const index = [];
  // the samples are no library: their page is generated from their README
  for (const pin of pins.filter((p) => p.name !== 'samples')) {
    const objects = [...reg.getObjects()]
      .filter((o) => (o.getType() === 'CLAS' || o.getType() === 'INTF') && o.getFiles().some((f) => f.getFilename().startsWith(`/${pin.name}/`)))
      .map((o) => describe(o))
      .sort((x, y) => x.name.localeCompare(y.name));
    if (objects.length === 0) continue;
    sidebar.push({ text: pin.name, collapsed: true, items: objects.map((d) => ({ text: d.name, link: `/reference/${pin.name}/${d.name}` })) });
    index.push(`## ${pin.name}`, '', `At \`${pin.commit.slice(0, 7)}\` of [${pin.repository.replace('https://github.com/', '')}](${pin.repository}/tree/${pin.commit}).`, '');
    index.push('| Class | |', '| --- | --- |');
    for (const d of objects) {
      const rel = `${pin.name}/${d.name}.md`;
      files[rel] = withGenerated(read(rel), d.name, pageBody(pin.name, pin, d));
      index.push(`| [\`${d.name}\`](./${pin.name}/${d.name}) | ${esc(d.doc.split(/(?<=\.)\s/)[0] || '')} |`);
    }
    index.push('');
  }
  files['index.md'] = withGenerated(read('index.md'), 'Reference', index.join('\n'));
  files['sidebar.json'] = `${JSON.stringify(sidebar, null, 2)}\n`;
  return files;
}

// Every file the reference has now, generated or not.
export function currentReference(dir = REFERENCE) {
  const files = {};
  const walk = (d) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else files[path.relative(dir, full).split(path.sep).join('/')] = fs.readFileSync(full, 'utf8');
    }
  };
  walk(dir);
  return files;
}
