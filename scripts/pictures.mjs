#!/usr/bin/env node
// pictures - runs the examples of a page that have a picture marker under
// the abaplint transpiler and writes their result next to the page. The
// picture of a page is never drawn by hand: it is what the example makes.
//
//   npm run pictures -- docs/abap-chart/bars.md [more pages]
//
// The marker is an HTML comment right above the fence of a method body:
//
//   <!-- picture: img/bars.svg from lv_svg -->          a string, written as it is
//   <!-- picture: img/form.png from lv_pdf -->          a PDF (xstring), its first
//                                                       page as PNG (pdftoppm)
//   <!-- picture: img/form.png from lv_pdf pages 1-2 dpi 50 -->   two pages
//   <!-- picture: img/text.png from lv_pdf crop -->     only what is printed
//
// The other whole classes of the page are transpiled with it, so a body may
// print a form class the page shows. Needs the libraries and open-abap-core
// under .deps/ (npm run deps -- open-abap-core) and, for a PDF, pdftoppm and
// ImageMagick's convert.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, depDir, readTools } from './lib/pins.mjs';
import { abapBlocks } from './lib/examples.mjs';
import { abapLibraries, sourceFiles } from './lib/abap.mjs';

const MARKER = /^(\S+)\s+from\s+(\w+)((?:\s+(?:pages\s+\d+(?:-\d+)?|dpi\s+\d+|crop))*)\s*$/;

function parseMarker(text) {
  const m = MARKER.exec(text);
  if (!m) throw new Error(`picture marker "${text}" - write "<file> from <variable> [pages n-m] [dpi n] [crop]"`);
  const pages = /pages\s+(\d+)(?:-(\d+))?/.exec(m[3]);
  const dpi = /dpi\s+(\d+)/.exec(m[3]);
  return {
    file: m[1],
    variable: m[2],
    first: pages ? Number(pages[1]) : 1,
    last: pages ? Number(pages[2] ?? pages[1]) : 1,
    dpi: dpi ? Number(dpi[1]) : 60,
    crop: /\bcrop\b/.test(m[3]),
  };
}

function wrapper(name, body, variable) {
  return [
    `CLASS ${name} DEFINITION PUBLIC FINAL CREATE PUBLIC.`,
    '  PUBLIC SECTION.',
    '    METHODS run EXPORTING result TYPE REF TO data RAISING cx_static_check.',
    'ENDCLASS.',
    `CLASS ${name} IMPLEMENTATION.`,
    '  METHOD run.',
    body,
    `    result = REF #( ${variable} ).`,
    '  ENDMETHOD.',
    'ENDCLASS.',
  ].join('\n');
}

// The libraries a page names: those with a class the blocks mention.
function librariesOf(code) {
  const lower = code.toLowerCase();
  return abapLibraries().filter((pin) => sourceFiles(pin.name).some((file) => {
    const name = path.basename(file).split('.')[0];
    return name.startsWith('zabapdoc_') && lower.includes(name);
  }));
}

function transpile(work, files, libraries) {
  const src = path.join(work, 'src');
  fs.mkdirSync(src, { recursive: true });
  for (const pin of libraries) {
    for (const file of sourceFiles(pin.name)) fs.copyFileSync(file, path.join(src, path.basename(file)));
  }
  for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(src, name), text);
  const core = readTools().find((tool) => tool.name === 'open-abap-core');
  const config = {
    input_folder: 'src',
    output_folder: 'out',
    libs: [{ folder: path.relative(work, depDir(core.name)), name: core.name }],
    write_unit_tests: false,
    write_source_map: false,
    options: {
      ignoreSyntaxCheck: false,
      addFilenames: true,
      addCommonJS: true,
      unknownTypes: 'runtimeError',
      skipReposrc: true,
      keywords: ['return', 'in', 'class', 'for', 'delete', 'var'],
    },
  };
  fs.writeFileSync(path.join(work, 'abap_transpile.json'), JSON.stringify(config, null, 2));
  execFileSync(path.join(ROOT, 'node_modules', '.bin', 'abap_transpile'), [path.join(work, 'abap_transpile.json')], { cwd: work, stdio: ['ignore', 'inherit', 'inherit'] });
}

async function run(work, className) {
  const out = path.join(work, 'out');
  const init = await import(pathToFileURL(path.join(out, 'init.mjs')).href);
  await init.initializeABAP();
  const mod = await import(pathToFileURL(path.join(out, 'project', `${className}.clas.mjs`)).href);
  const obj = await new mod[className]().constructor_();
  // TYPE REF TO data: takes the reference to a variable of any type
  const result = new abap.types.DataReference(new abap.types.String(), { generic: true });
  await obj.run({ result });
  const value = result.getPointer();
  if (value instanceof abap.types.XString) return { bytes: Buffer.from(value.get(), 'hex') };
  return { text: value.get() };
}

function writePicture(target, result, marker, work) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  if (result.text !== undefined) {
    fs.writeFileSync(target, result.text.endsWith('\n') ? result.text : `${result.text}\n`);
    return;
  }
  if (!target.endsWith('.png')) throw new Error(`${target}: a PDF becomes a .png`);
  const pdf = path.join(work, 'result.pdf');
  fs.writeFileSync(pdf, result.bytes);
  const prefix = path.join(work, 'page');
  execFileSync('pdftoppm', ['-png', '-r', String(marker.dpi), '-f', String(marker.first), '-l', String(marker.last), pdf, prefix]);
  const pages = fs.readdirSync(work).filter((f) => f.startsWith('page') && f.endsWith('.png')).sort().map((f) => path.join(work, f));
  if (pages.length === 0) throw new Error(`${target}: the PDF has no page ${marker.first}`);
  // crop: what is printed, with a white margin; then a gray frame around
  // every page, the pages side by side
  const frame = marker.crop ? ['-trim', '+repage', '-bordercolor', 'white', '-border', '16'] : [];
  execFileSync('convert', [...pages.flatMap((p) => ['(', p, ...frame, '-bordercolor', '#c8c8c8', '-border', '1', ')']), '-background', 'white', '+append', '-strip', target]);
}

export async function pictures(pageFile) {
  const text = fs.readFileSync(pageFile, 'utf8');
  const blocks = abapBlocks(text);
  const classes = {};
  for (const block of blocks) {
    if ('fragment' in block.markers) continue;
    if (block.kind.type === 'class') classes[`${block.kind.name}.clas.abap`] = block.code;
    if (block.kind.type === 'interface') classes[`${block.kind.name}.intf.abap`] = block.code;
  }
  const written = [];
  for (const block of blocks.filter((b) => 'picture' in b.markers)) {
    const marker = parseMarker(block.markers.picture);
    if (block.kind.type !== 'body') throw new Error(`${pageFile}:${block.line}: a picture is made by a method body`);
    // inside the repository, so that the transpiled code finds @abaplint/runtime
    fs.mkdirSync(path.join(ROOT, '.deps', '.work'), { recursive: true });
    const work = fs.mkdtempSync(path.join(ROOT, '.deps', '.work', 'picture-'));
    const name = 'zcl_docs_picture';
    const files = { ...classes, [`${name}.clas.abap`]: wrapper(name, block.code, marker.variable) };
    const libraries = librariesOf(Object.values(files).join('\n'));
    const target = path.resolve(path.dirname(pageFile), marker.file);
    try {
      transpile(work, files, libraries);
      writePicture(target, await run(work, name), marker, work);
    } finally {
      fs.rmSync(work, { recursive: true, force: true });
    }
    written.push(path.relative(ROOT, target));
  }
  return written;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pages = process.argv.slice(2);
  if (pages.length === 0) {
    console.error('usage: npm run pictures -- <page.md> [...]');
    process.exit(2);
  }
  for (const page of pages) {
    for (const file of await pictures(page)) console.log(`pictures: ${file}`);
  }
}
