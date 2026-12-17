#!/usr/bin/env node
// generate:llms - writes docs/public/llms.txt (every page of the sidebar
// with one sentence) and a Markdown copy of every page into docs/public/,
// from the sidebar. Runs inside docs:build; the files are ignored by git.
//
// The sentence of a page is the `description` of its front matter or else
// the first sentence of its first paragraph; a page without either is
// refused.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { DOCS, sidebarEntries, fileOfLink, splitPage, firstHeading, plainText } from './lib/pages.mjs';

export const SITE = 'https://abap-documents.github.io/docs';

export function firstSentence(body) {
  const lines = body.split(/\r?\n/);
  let fence = false;
  const paragraph = [];
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; if (paragraph.length) break; continue; }
    if (fence) continue;
    const t = line.trim();
    if (t === '') { if (paragraph.length) break; continue; }
    if (/^(#|<|\||-\s|\*\s|>|!\[|:::|\d+\.\s)/.test(t)) { if (paragraph.length) break; continue; }
    paragraph.push(t);
  }
  if (paragraph.length === 0) return undefined;
  const text = plainText(paragraph.join(' '));
  const m = /^(.+?[.!?])(\s|$)/.exec(text);
  return m ? m[1] : text;
}

const clean = (body) => body.replace(/^<!--.*-->\s*\n/gm, '').replace(/\n{3,}/g, '\n\n').trim() + '\n';

// -> { files: { 'llms.txt': text, 'a/b.md': text }, errors }
export function generateLlms(sidebar, docsDir = DOCS) {
  const errors = [];
  const files = {};
  const sections = [];
  let current;
  for (const entry of sidebarEntries(sidebar)) {
    const file = fileOfLink(entry.link, docsDir);
    const rel = path.relative(docsDir, file).split(path.sep).join('/');
    if (!fs.existsSync(file)) { errors.push(`${rel}: no page`); continue; }
    const { frontmatter, body } = splitPage(fs.readFileSync(file, 'utf8'));
    const sentence = frontmatter.description || firstSentence(body);
    if (!sentence) { errors.push(`${rel}: no sentence - give the page a first paragraph or a description`); continue; }
    files[rel] = clean(body);
    const group = entry.groups.join(' / ');
    if (!current || current.group !== group) { current = { group, lines: [] }; sections.push(current); }
    current.lines.push(`- [${firstHeading(body) ?? entry.text}](${SITE}/${rel}): ${sentence}`);
  }
  files['llms.txt'] = [
    '# abap-documents',
    '',
    '> The documentation of the libraries of abap-documents: PDF forms, e-invoices, Word documents, labels and charts in plain ABAP. Every page is linked here as Markdown.',
    '',
    ...sections.flatMap((s) => [`## ${s.group}`, '', ...s.lines, '']),
  ].join('\n');
  return { files, errors };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { sidebar } = await import('../docs/.vitepress/sidebar.mjs');
  const { files, errors } = generateLlms(sidebar);
  for (const error of errors) console.error(`generate:llms: ${error}`);
  if (errors.length > 0) process.exit(1);
  const out = path.join(DOCS, 'public');
  for (const [rel, text] of Object.entries(files)) {
    const target = path.join(out, rel);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text);
  }
  console.log(`generate:llms: llms.txt and ${Object.keys(files).length - 1} pages`);
}
