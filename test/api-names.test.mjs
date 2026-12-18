import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkApiNames } from '../scripts/check-api-names.mjs';
import { libraryRegistry } from '../scripts/lib/abap.mjs';
import { nameIndex } from '../scripts/lib/names.mjs';

const index = nameIndex(libraryRegistry({}).reg);
const check = (text) => checkApiNames([{ name: 'page.md', text }], index).errors;

test('accepts classes, methods, types and interface methods that exist', () => {
  assert.deepEqual(check('Call `zabapdoc_cl_adoc_pdf_form=>print( )` with a `zabapdoc_cl_adoc_pdf_form=>ty_s_form`; '
    + 'a form class implements `zabapdoc_if_adoc_pdf_data~get`.'), []);
});

test('refuses a class that does not exist', () => {
  assert.match(check('Use zabapdoc_cl_adoc_pdf_nothing.').join('\n'), /page\.md:1: zabapdoc_cl_adoc_pdf_nothing - .* does not exist/);
});

test('refuses a method that does not exist', () => {
  assert.match(check('Text\n\n`zabapdoc_cl_adoc_pdf_form=>print_all( )`').join('\n'), /page\.md:3: .*has no print_all/);
});

test('leaves fenced code alone', () => {
  assert.deepEqual(check('```abap\nzabapdoc_cl_adoc_pdf_nothing=>x( ).\n```\n'), []);
});

test('refuses a method that is not public', () => {
  const index2 = index.get('zabapdoc_cl_adoc_pdf_form');
  const hidden = [...index2.methods].find((m) => !index2.publicMethods.has(m));
  assert.match(check(`\`zabapdoc_cl_adoc_pdf_form=>${hidden}( )\``).join('\n'), /is not public/);
});

test('accepts a structured constant (CONSTANTS: BEGIN OF)', () => {
  assert.deepEqual(check('`zabapdoc_cl_adoc_label=>cs_resolution`'), []);
});
