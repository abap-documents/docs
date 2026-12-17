// The page of the samples, generated from the repository samples at its pin:
// every sample of the section "The samples" of its README - its title, the
// libraries it shows, its class with a link to the source, the paragraph
// that says what it shows, its picture - and the public methods of the class.

import fs from 'node:fs';
import path from 'node:path';
import { readPins, depDir } from './pins.mjs';
import { DOCS } from './pages.mjs';
import { describe, withGenerated } from './reference.mjs';

export const PAGE = path.join(DOCS, 'samples', 'index.md');
export const START = '<!-- generated:start - written by npm run generate:samples, do not edit -->';

// The samples of a README: [{ title, libraries, cls, text, picture }]
export function samplesOf(readme) {
  const section = /^## The samples\s*$([\s\S]*?)^## /m.exec(readme);
  if (!section) throw new Error('samples: the README has no section "The samples"');
  const result = [];
  for (const part of section[1].split(/^### /m).slice(1)) {
    const [head, ...rest] = part.split('\n');
    const m = /^(.*?)\s+-\s+(.*)$/.exec(head.trim());
    const body = rest.join('\n').trim();
    const paragraph = body.split(/\n\s*\n/)[0].replace(/\s*\n\s*/g, ' ');
    const cls = /^`(zabaputil_\w+)`\s+-\s+(.*)$/.exec(paragraph);
    if (!m || !cls) throw new Error(`samples: "${head}" is not "### <title> - <libraries>" with "\`<class>\` - <text>"`);
    const img = /<img[^>]*\balt="([^"]*)"[^>]*\bsrc="([^"]*)"/.exec(body) ?? /<img[^>]*\bsrc="([^"]*)"[^>]*\balt="([^"]*)"/.exec(body);
    let picture;
    if (img) picture = img[0].indexOf('alt=') < img[0].indexOf('src=') ? { alt: img[1], src: img[2] } : { alt: img[2], src: img[1] };
    result.push({ title: m[1], libraries: m[2].split(/\s*,\s*/), cls: cls[1], text: cls[2].charAt(0).toUpperCase() + cls[2].slice(1), picture });
  }
  return result;
}

const LIBRARY_PAGES = new Set(['abap-pdf', 'abap-einvoice', 'abap-docx', 'abap-label', 'abap-chart']);

export function samplesBody(reg, pin, readme) {
  const out = [`The samples at \`${pin.commit.slice(0, 7)}\` of [abap-documents/samples](${pin.repository}/tree/${pin.commit}).`, ''];
  for (const s of samplesOf(readme)) {
    const obj = reg.getObject('CLAS', s.cls.toUpperCase());
    if (!obj) throw new Error(`samples: ${s.cls} of the README is not in src/`);
    const d = describe(obj);
    out.push(`## ${s.title}`, '');
    out.push(`${s.libraries.map((l) => (LIBRARY_PAGES.has(l) ? `[${l}](/${l}/)` : l)).join(', ')} - class [\`${s.cls}\`](${pin.repository}/blob/${pin.commit}/src/${d.file})`, '');
    out.push(s.text, '');
    const methods = d.methods.filter((m) => m.static);
    if (methods.length) {
      const docs = methods.some((m) => m.doc);
      out.push(docs ? '| Method | Returns | |' : '| Method | Returns |', docs ? '| --- | --- | --- |' : '| --- | --- |');
      for (const m of methods) {
        const ret = m.parameters.find((p) => p.kind === 'returning');
        const row = `| \`${m.name}( )\` | ${ret ? `\`${ret.type}\`` : ''} |`;
        out.push(docs ? `${row} ${m.doc.replace(/\|/g, '\\|')} |` : row);
      }
      out.push('');
    }
    if (s.picture) {
      const src = /^https?:/.test(s.picture.src) ? s.picture.src : `${pin.repository.replace('https://github.com/', 'https://raw.githubusercontent.com/')}/${pin.commit}/${s.picture.src}`;
      out.push(`<img src="${src}" alt="${s.picture.alt}" width="300" />`, '');
    }
  }
  return out.join('\n');
}

// The page as it should be; undefined when samples has no README.
export function expectedSamples(reg, existing = fs.existsSync(PAGE) ? fs.readFileSync(PAGE, 'utf8') : undefined) {
  const pin = readPins().find((p) => p.name === 'samples');
  const readme = fs.readFileSync(path.join(depDir('samples'), 'README.md'), 'utf8');
  return withGenerated(existing, 'Samples', samplesBody(reg, pin, readme), START);
}
