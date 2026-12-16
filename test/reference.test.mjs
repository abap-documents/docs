import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareReference } from '../scripts/check-reference.mjs';
import { libraryRegistry } from '../scripts/lib/abap.mjs';
import { expectedReference, withGenerated, START, END } from '../scripts/lib/reference.mjs';

const { reg, pins } = libraryRegistry({});
const pdf = pins.filter((pin) => pin.name === 'abap-pdf');
const generated = expectedReference(reg, pdf, () => undefined);

test('accepts the reference as it was generated', () => {
  assert.deepEqual(compareReference(generated, generated), []);
});

test('refuses a reference that was not regenerated after the pin moved', () => {
  const moved = pdf.map((pin) => ({ ...pin, commit: '0123456789abcdef0123456789abcdef01234567' }));
  const errors = compareReference(expectedReference(reg, moved, (rel) => generated[rel]), generated);
  assert.match(errors.join('\n'), /abap-pdf\/zabaputil_cl_util_pdf_form\.md: stale/);
});

test('refuses a page edited between its markers, a missing page and a page of no class', () => {
  const current = { ...generated, 'abap-pdf/zabaputil_cl_util_pdf_gone.md': '# gone\n' };
  current['abap-pdf/zabaputil_cl_util_pdf.md'] = current['abap-pdf/zabaputil_cl_util_pdf.md'].replace('## Methods', '## Methods, edited');
  delete current['abap-pdf/zabaputil_cl_util_pdf_form.md'];
  const errors = compareReference(generated, current).join('\n');
  assert.match(errors, /zabaputil_cl_util_pdf\.md: stale/);
  assert.match(errors, /zabaputil_cl_util_pdf_form\.md: missing/);
  assert.match(errors, /zabaputil_cl_util_pdf_gone\.md: no class/);
});

test('keeps what stands outside the markers', () => {
  const page = `# x\n\nWritten by hand.\n\n${START}\nold\n${END}\n\nAfter.\n`;
  assert.equal(withGenerated(page, 'x', 'new'), `# x\n\nWritten by hand.\n\n${START}\n\n::: v-pre\n\nnew\n\n:::\n\n${END}\n\nAfter.\n`);
});
