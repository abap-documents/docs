#!/usr/bin/env node
// check:samples - the samples page as generate:samples would write it, byte
// for byte; a moved pin or a changed README of samples fails until the
// page is generated anew.

import fs from 'node:fs';
import { libraryRegistry } from './lib/abap.mjs';
import { PAGE, expectedSamples } from './lib/samples.mjs';

const current = fs.readFileSync(PAGE, 'utf8');
if (expectedSamples(libraryRegistry({}).reg, current) !== current) {
  console.error('check:samples: docs/samples/index.md is stale - run npm run generate:samples');
  process.exit(1);
}
console.log('check:samples: docs/samples/index.md as generated');
