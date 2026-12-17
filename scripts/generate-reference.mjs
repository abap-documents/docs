#!/usr/bin/env node
// generate:reference - writes docs/reference/: a page per public class and
// interface of every library at its pin, with its public methods, their
// parameters, types, defaults and ABAP Doc, between two marker lines (what
// stands outside them is kept), the index of the reference and its part of
// the sidebar (docs/reference/sidebar.json). A page of a class that is gone
// is deleted.

import fs from 'node:fs';
import path from 'node:path';
import { libraryRegistry } from './lib/abap.mjs';
import { REFERENCE, expectedReference, currentReference } from './lib/reference.mjs';

const { reg, pins } = libraryRegistry({});
const expected = expectedReference(reg, pins);
const current = currentReference();
for (const rel of Object.keys(current)) {
  if (!(rel in expected) && /\.md$|\.json$/.test(rel)) fs.rmSync(path.join(REFERENCE, rel));
}
let changed = 0;
for (const [rel, text] of Object.entries(expected)) {
  if (current[rel] === text) continue;
  fs.mkdirSync(path.dirname(path.join(REFERENCE, rel)), { recursive: true });
  fs.writeFileSync(path.join(REFERENCE, rel), text);
  changed += 1;
}
console.log(`generate:reference: ${Object.keys(expected).length} files, ${changed} written`);
