import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateLlms, firstSentence } from '../scripts/generate-llms.mjs';
import { folder } from './helpers.mjs';

const sidebar = [{ text: 'abap-pdf', items: [{ text: 'Printing', link: '/abap-pdf/printing' }] }];

test('lists a page with its first sentence and copies it', () => {
  const docs = folder({ 'abap-pdf/printing.md': '# Printing\n\nA form is printed by `print( )`. It returns the file.\n' });
  const { files, errors } = generateLlms(sidebar, docs);
  assert.deepEqual(errors, []);
  assert.match(files['llms.txt'], /## abap-pdf\n\n- \[Printing\]\(https:\/\/abap-documents\.github\.io\/docs\/abap-pdf\/printing\.md\): A form is printed by print\( \)\./);
  assert.match(files['abap-pdf/printing.md'], /^# Printing/);
});

test('takes the description of the front matter first', () => {
  const docs = folder({ 'abap-pdf/printing.md': '---\ndescription: How a form is printed.\n---\n# Printing\n\nText.\n' });
  assert.match(generateLlms(sidebar, docs).files['llms.txt'], /: How a form is printed\./);
});

test('refuses a page without a sentence', () => {
  const docs = folder({ 'abap-pdf/printing.md': '# Printing\n\n```abap\nx = 1.\n```\n' });
  assert.match(generateLlms(sidebar, docs).errors.join('\n'), /abap-pdf\/printing\.md: no sentence/);
});

test('the first sentence ends at its full stop', () => {
  assert.equal(firstSentence('# T\n\nOne idea. Two ideas.\n'), 'One idea.');
});
