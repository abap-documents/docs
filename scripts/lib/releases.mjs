// The release table of get-started/releases, generated from releases.json of
// integration-tests at its pin: a row per library that has ABAP source, with
// its tag and the tag of its downport. integration-tests keeps that file and
// verifies every tag in it, so no version is written by hand here.

import fs from 'node:fs';
import path from 'node:path';
import { depDir, readManifestPin } from './pins.mjs';
import { DOCS } from './pages.mjs';
import { withGenerated } from './reference.mjs';

export const PAGE = path.join(DOCS, 'get-started', 'releases.md');
export const START = '<!-- generated:start - written by npm run generate:releases, do not edit -->';

const URL = 'https://github.com/abap-documents/';

// The libraries the page itself lists as merged: its table "Merged libraries"
// names the repository each class came from.
export function mergedOf(page) {
  const section = /^## Merged libraries\s*$([\s\S]*?)(?=^## |$(?![\s\S]))/m.exec(page);
  return new Set([...(section?.[1] ?? '').matchAll(/^\| `zabapdoc_\w+` \| ([a-z0-9-]+), /gm)].map((m) => m[1]));
}

// A library is an entry with a downport that is not an app.
export function releasesBody(manifest, merged = new Set()) {
  const rows = Object.entries(manifest)
    .filter(([name, entry]) => entry.downport && !name.startsWith('app-'))
    .map(([name, { tag }]) => {
      if (!/^v\d+\.\d+\.\d+$/.test(tag)) throw new Error(`releases: ${name} has the tag "${tag}"`);
      const label = merged.has(name) ? `${name} - [merged](#merged-libraries)` : name;
      return `| ${label} | [${tag}](${URL}${name}/releases/tag/${tag}) | [${tag}-702](${URL}${name}/tree/${tag}-702) |`;
    });
  if (rows.length === 0) throw new Error('releases: the manifest names no library');
  return ['| Library | Main source | Downport |', '| --- | --- | --- |', ...rows].join('\n');
}

export function readManifest() {
  const pin = readManifestPin();
  const file = path.join(depDir(pin.name), 'releases.json');
  if (!fs.existsSync(file)) throw new Error(`.deps/${pin.name} is missing - run npm run deps`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function expectedReleases(manifest, current) {
  return withGenerated(current, 'Releases', releasesBody(manifest, mergedOf(current)), START);
}
