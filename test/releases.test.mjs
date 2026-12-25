import { test } from 'node:test';
import assert from 'node:assert/strict';
import { releasesBody, mergedOf, expectedReleases, START } from '../scripts/lib/releases.mjs';

const manifest = {
  'abap-pdf': { tag: 'v0.10.0', sha: 'a', downport: 'b' },
  'abap-branding': { tag: 'v0.1.0', sha: 'a', downport: 'b' },
  'abap-layout': { tag: 'v0.3.0', sha: 'a' },
  'app-html-editor': { tag: 'v0.5.0', sha: 'a', downport: 'b' },
  templates: { tag: 'v0.7.0', sha: 'a' },
};
const page = `# Releases\n\n${START}\nold\n<!-- generated:end -->\n\n## Merged libraries\n\n| Class | From | Now |\n| --- | --- | --- |\n| \`zabapdoc_cl_adoc_brand\` | abap-branding, [v0.1.0](x) | abap-business-documents |\n`;

test('a row per library with a downport: no app, nothing without ABAP source', () => {
  const body = releasesBody(manifest);
  assert.match(body, /\| abap-pdf \| \[v0\.10\.0\]\(https:\/\/github\.com\/abap-documents\/abap-pdf\/releases\/tag\/v0\.10\.0\) \| \[v0\.10\.0-702\]/);
  assert.doesNotMatch(body, /abap-layout|app-html-editor|templates/);
});

test('a library of the table "Merged libraries" is marked as merged', () => {
  assert.deepEqual([...mergedOf(page)], ['abap-branding']);
  assert.match(expectedReleases(manifest, page), /\| abap-branding - \[merged\]\(#merged-libraries\) \|/);
});

test('another tag changes the page, so check:releases refuses the old one', () => {
  const moved = { ...manifest, 'abap-pdf': { ...manifest['abap-pdf'], tag: 'v0.11.0' } };
  assert.notEqual(expectedReleases(manifest, page), expectedReleases(moved, page));
});

test('refuses a tag that is not a version', () => {
  assert.throws(() => releasesBody({ 'abap-pdf': { tag: 'main', downport: 'b' } }), /has the tag/);
});
