import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLinks, familyRepositories } from '../scripts/check-links.mjs';
import { folder } from './helpers.mjs';

const repo = folder({ 'README.md': '# lib\n', 'src/zcl_a.clas.abap': '' });
const repositories = [{ repo: 'abap-documents/lib', dir: repo }];
const site = (html) => folder({
  'index.html': '<h1 id="top">Home</h1>',
  'guide/printing.html': '<h2 id="sums">Sums</h2>',
  'guide/index.html': html,
});
const check = (html) => checkLinks(site(html), repositories).errors;

test('accepts links that have a target', () => {
  assert.deepEqual(check('<a href="/docs/guide/printing.html#sums">x</a><a href="./printing">y</a><a href="../#top">z</a>'
    + '<a href="https://github.com/abap-documents/lib/blob/main/src/zcl_a.clas.abap">s</a><a href="https://example.com/x">e</a>'), []);
});

test('refuses a link to a page that does not exist', () => {
  assert.match(check('<a href="/docs/guide/tables.html">x</a>').join('\n'), /guide\/index\.html: \/docs\/guide\/tables\.html has no target/);
});

test('refuses an anchor that is not on its page', () => {
  assert.match(check('<a href="/docs/guide/printing.html#totals">x</a>').join('\n'), /no heading #totals/);
});

test('refuses a link to a file that is not in the repository at its pin', () => {
  assert.match(check('<a href="https://github.com/abap-documents/lib/blob/main/src/zcl_b.clas.abap">x</a>').join('\n'), /src\/zcl_b\.clas\.abap is not in abap-documents\/lib/);
});

test('checks the links into integration-tests, which is pinned beside the libraries', () => {
  assert.ok(familyRepositories().some((r) => r.repo === 'abap-documents/integration-tests'));
});
