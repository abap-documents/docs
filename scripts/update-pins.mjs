#!/usr/bin/env node
// update-pins - moves the pin of every library in .github/upstream.json, and
// of the release manifest, to the newest commit of its main and writes what moved, as the text of a
// pull request, to the file given (or prints it). The tools stay as they
// are. The workflow update-pins.yml runs it once a day.
//
//   node scripts/update-pins.mjs [summary.md]

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/pins.mjs';

const file = path.join(ROOT, '.github', 'upstream.json');
const upstream = JSON.parse(fs.readFileSync(file, 'utf8'));
const moved = [];
for (const pin of [...upstream.libraries, upstream.manifest]) {
  const out = execFileSync('git', ['ls-remote', pin.repository, 'refs/heads/main'], { encoding: 'utf8' }).trim();
  const head = out.split(/\s+/)[0];
  if (!/^[0-9a-f]{40}$/.test(head)) throw new Error(`update-pins: no main in ${pin.repository}`);
  if (head !== pin.commit) {
    moved.push(`- **${pin.name}**: [\`${pin.commit.slice(0, 7)}\` -> \`${head.slice(0, 7)}\`](${pin.repository}/compare/${pin.commit}...${head})`);
    pin.commit = head;
  }
}
fs.writeFileSync(file, `${JSON.stringify(upstream, null, 2)}\n`);

const summary = moved.length === 0 ? 'No pin moved.\n' : [
  'The pins moved to the newest commit of each main, and the reference is generated anew:',
  '',
  ...moved,
  '',
  'Before this is merged, for every library above:',
  '',
  '- read what changed (the links compare the commits) and correct the pages of its chapter;',
  '- run `npm run pictures` on the pages whose examples print something;',
  '- run `npm run check` - this pull request was opened by a workflow, so the check',
  '  workflow does not start by itself.',
  '',
].join('\n');
const target = process.argv[2];
if (target) fs.writeFileSync(target, summary);
else process.stdout.write(summary);
console.error(`update-pins: ${moved.length} moved`);
