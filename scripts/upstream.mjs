#!/usr/bin/env node
// Checks out every library of .github/upstream.json, and the release manifest,
// at its pinned commit
// under .deps/<name>. A library that is at its pin already is left alone,
// so a second run does nothing.
//
//   node scripts/upstream.mjs              all libraries
//   node scripts/upstream.mjs abap-pdf     only the ones named - a tool of
//                                          upstream.json only when named

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readPins, readManifestPin, readTools } from './lib/pins.mjs';

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

const wanted = process.argv.slice(2);
const all = [...readPins(), readManifestPin(), ...(wanted.length > 0 ? readTools() : [])];
const pins = all.filter((pin) => wanted.length === 0 || wanted.includes(pin.name));
if (wanted.length > 0 && pins.length !== wanted.length) {
  console.error(`upstream: unknown library in ${wanted.join(', ')}`);
  process.exit(2);
}

for (const pin of pins) {
  const dir = path.join(ROOT, '.deps', pin.name);
  if (fs.existsSync(path.join(dir, '.git'))) {
    let head = '';
    try { head = git(dir, 'rev-parse', 'HEAD'); } catch { /* no commit yet */ }
    if (head === pin.commit) {
      console.log(`upstream: ${pin.name} at ${pin.commit.slice(0, 7)}`);
      continue;
    }
  } else {
    fs.mkdirSync(dir, { recursive: true });
    git(dir, 'init', '--quiet');
    git(dir, 'remote', 'add', 'origin', pin.repository);
  }
  git(dir, 'fetch', '--quiet', '--depth', '1', 'origin', pin.commit);
  git(dir, 'checkout', '--quiet', '--force', pin.commit);
  console.log(`upstream: ${pin.name} checked out at ${pin.commit.slice(0, 7)}`);
}
