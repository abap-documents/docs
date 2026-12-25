#!/usr/bin/env node
// generate:releases - writes the release table of get-started/releases from
// releases.json of integration-tests at its pin.

import fs from 'node:fs';
import { PAGE, expectedReleases, readManifest } from './lib/releases.mjs';

fs.writeFileSync(PAGE, expectedReleases(readManifest(), fs.readFileSync(PAGE, 'utf8')));
console.log('generate:releases: docs/get-started/releases.md written');
