#!/usr/bin/env node
// check:reference - generates the reference anew in memory and compares it
// byte for byte with docs/reference/: a changed pin, a changed class or a
// page edited between its markers fails until npm run generate:reference
// has run.

import { pathToFileURL } from 'node:url';
import { libraryRegistry } from './lib/abap.mjs';
import { expectedReference, currentReference } from './lib/reference.mjs';

export function compareReference(expected, current) {
  const errors = [];
  for (const [rel, text] of Object.entries(expected)) {
    if (!(rel in current)) errors.push(`${rel}: missing`);
    else if (current[rel] !== text) errors.push(`${rel}: stale`);
  }
  for (const rel of Object.keys(current)) {
    if (!(rel in expected)) errors.push(`${rel}: no class of a library at its pin`);
  }
  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { reg, pins } = libraryRegistry({});
  const current = currentReference();
  const errors = compareReference(expectedReference(reg, pins, (rel) => current[rel]), current);
  for (const error of errors) console.error(`check:reference: ${error}`);
  if (errors.length > 0) {
    console.error('check:reference: run npm run generate:reference');
    process.exit(1);
  }
  console.log(`check:reference: ${Object.keys(current).length} files as generated`);
}
