// The pins of .github/upstream.json and where their checkouts are.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function readPins() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, '.github', 'upstream.json'), 'utf8')).libraries;
}

// The repository whose releases.json names the released tag of every library.
export function readManifestPin() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, '.github', 'upstream.json'), 'utf8')).manifest;
}

// What the scripts need beside the libraries, pinned the same way.
export function readTools() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, '.github', 'upstream.json'), 'utf8')).tools ?? [];
}

export function depDir(name) {
  return path.join(ROOT, '.deps', name);
}

// The checkout of a library; stops with a message when it is missing or not
// at its pin.
export function requireDeps(names = readPins().map((pin) => pin.name)) {
  const pins = readPins().filter((pin) => names.includes(pin.name));
  for (const pin of pins) {
    const dir = depDir(pin.name);
    let head = '';
    if (fs.existsSync(path.join(dir, '.git'))) {
      try { head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { /* no commit */ }
    }
    if (head !== pin.commit) {
      throw new Error(`.deps/${pin.name} is not at its pin - run npm run deps`);
    }
  }
  return pins;
}
