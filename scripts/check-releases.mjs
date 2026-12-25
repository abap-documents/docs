#!/usr/bin/env node
// check:releases - the release table as generate:releases would write it,
// byte for byte; a moved pin of integration-tests with other tags fails
// until the page is generated anew.

import fs from 'node:fs';
import { PAGE, expectedReleases, readManifest } from './lib/releases.mjs';

const current = fs.readFileSync(PAGE, 'utf8');
if (expectedReleases(readManifest(), current) !== current) {
  console.error('check:releases: docs/get-started/releases.md is stale - run npm run generate:releases');
  process.exit(1);
}
console.log('check:releases: docs/get-started/releases.md as generated');
