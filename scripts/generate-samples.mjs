#!/usr/bin/env node
// generate:samples - writes the generated part of docs/samples/index.md from
// the repository samples at its pin (scripts/lib/samples.mjs).

import fs from 'node:fs';
import { libraryRegistry } from './lib/abap.mjs';
import { PAGE, expectedSamples } from './lib/samples.mjs';

fs.writeFileSync(PAGE, expectedSamples(libraryRegistry({}).reg));
console.log('generate:samples: docs/samples/index.md');
