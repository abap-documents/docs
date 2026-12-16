#!/usr/bin/env node
// check:api-names - every zabaputil_* name in the prose and the inline code
// of a page exists in the library at its pin: a class or an interface, and
// what follows it - cls=>method, cls->method, intf~method, cls=>intf~method -
// a method, attribute, constant or type it declares. Fenced code is left to
// check:examples.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { markdownFiles } from './lib/pages.mjs';
import { libraryRegistry } from './lib/abap.mjs';
import { nameIndex, unknownName } from './lib/names.mjs';

const NAME = /\b(zabaputil_\w+)(?:(=>|->|~)(\w+)(?:~(\w+))?)?/gi;

// The lines of a page outside fenced code and outside a generated part of
// the reference (its text is the ABAP Doc of the library), with their numbers.
function proseLines(text) {
  const result = [];
  let fence = null;
  let generated = false;
  text.split(/\r?\n/).forEach((line, i) => {
    if (line.startsWith('<!-- generated:start')) generated = true;
    if (line.startsWith('<!-- generated:end')) { generated = false; return; }
    if (generated) return;
    const m = /^\s*(```|~~~)/.exec(line);
    if (m) {
      if (fence === null) fence = m[1];
      else if (m[1] === fence) fence = null;
      return;
    }
    if (fence === null) result.push({ line, number: i + 1 });
  });
  return result;
}

export function checkApiNames(pages, index) {
  const errors = [];
  let count = 0;
  for (const page of pages) {
    for (const { line, number } of proseLines(page.text)) {
      for (const m of line.matchAll(NAME)) {
        count += 1;
        let [, cls, sep, member, sub] = m;
        if (sep === '~') { sub = undefined; }
        const why = sep === '~' ? unknownName(index, cls, member) : unknownName(index, cls, member, sub);
        if (why) errors.push(`${page.name}:${number}: ${m[0]} - ${why}`);
      }
    }
  }
  return { errors, count };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const index = nameIndex(libraryRegistry({}).reg);
  const files = process.argv.length > 2 ? process.argv.slice(2).map((f) => path.resolve(f)) : markdownFiles();
  const pages = files.map((file) => ({ name: path.relative(process.cwd(), file), text: fs.readFileSync(file, 'utf8') }));
  const { errors, count } = checkApiNames(pages, index);
  for (const error of errors) console.error(`check:api-names: ${error}`);
  if (errors.length > 0) process.exit(1);
  console.log(`check:api-names: ${count} names exist`);
}
