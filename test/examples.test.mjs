import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkExamples, RULES } from '../scripts/check-examples.mjs';
import { libraryRegistry } from '../scripts/lib/abap.mjs';

const { reg } = libraryRegistry(RULES);
const page = (text) => [{ name: 'page.md', text }];
const fence = (code, marker = '') => `${marker}\n\`\`\`abap\n${code}\n\`\`\`\n`;

test('accepts a method body that calls what exists', () => {
  const { errors, count } = checkExamples(page(fence('DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( ).\nDATA(lv_pdf) = lo_pdf->render( ).')), reg);
  assert.deepEqual(errors, []);
  assert.equal(count, 1);
});

test('refuses a method that does not exist', () => {
  const { errors } = checkExamples(page(fence('DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print_it( 1 ).')), reg);
  assert.match(errors.join('\n'), /page\.md:3: Method "print_it" not found/);
});

test('refuses a parameter that does not exist', () => {
  const { errors } = checkExamples(page(fence('DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( ).\nlo_pdf->render( no_such_parameter = 1 ).')), reg);
  assert.equal(errors.length, 1);
});

test('refuses a type that does not exist', () => {
  const { errors } = checkExamples(page(fence('DATA ls_form TYPE zabapdoc_cl_adoc_pdf_form=>ty_s_no_such_type.')), reg);
  assert.match(errors.join('\n'), /TY_S_NO_SUCH_TYPE/i);
});

test('refuses a whole class that does not parse', () => {
  const code = 'CLASS zcl_docs_broken DEFINITION PUBLIC.\n  PUBLIC SECTION.\n    METHODS run.\nENDCLASS.\nCLASS zcl_docs_broken IMPLEMENTATION.\n  METHOD run.\n    this is not abap.\n  ENDMETHOD.\nENDCLASS.';
  assert.notDeepEqual(checkExamples(page(fence(code)), reg).errors, []);
});

test('skips a fragment, but only with a reason', () => {
  assert.deepEqual(checkExamples(page(fence('lo_pdf->nonsense( ).', '<!-- fragment: shows one call -->')), reg).errors, []);
  assert.match(checkExamples(page(fence('lo_pdf->nonsense( ).', '<!-- fragment: -->')), reg).errors.join('\n'), /has to say why/);
});

test('knows the exception classes of the libraries: a cx_no_check class is no RAISING in 7.50', () => {
  const code = 'CLASS zcl_docs_raising DEFINITION PUBLIC.\n  PUBLIC SECTION.\n    METHODS run RAISING zabapdoc_cx_adoc_pdf_error.\nENDCLASS.\nCLASS zcl_docs_raising IMPLEMENTATION.\n  METHOD run.\n  ENDMETHOD.\nENDCLASS.';
  assert.match(checkExamples(page(fence(code)), reg).errors.join('\n'), /only subclasses of CX_STATIC_CHECK or CX_DYNAMIC_CHECK/);
});

test('refuses a statement abaplint calls obsolete', () => {
  assert.match(checkExamples(page(fence('DATA lv_a TYPE i.\nMOVE 1 TO lv_a.')), reg).errors.join('\n'), /obsolete/i);
});
