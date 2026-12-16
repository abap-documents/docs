import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkSidebar } from '../scripts/check-sidebar.mjs';
import { folder } from './helpers.mjs';

const sidebar = [{ text: 'Chapter', items: [{ text: 'Overview', link: '/chapter/' }, { text: 'Printing', link: '/chapter/printing' }] }];

test('accepts a sidebar that matches its pages', () => {
  const docs = folder({
    'index.md': '---\nlayout: home\n---\n',
    'chapter/index.md': '# Overview\n',
    'chapter/printing.md': '# Printing\n',
  });
  assert.deepEqual(checkSidebar(sidebar, docs), []);
});

test('refuses an entry without a page', () => {
  const docs = folder({ 'chapter/index.md': '# Overview\n' });
  assert.match(checkSidebar(sidebar, docs).join('\n'), /no page chapter\/printing\.md/);
});

test('refuses a page that is not in the sidebar', () => {
  const docs = folder({ 'chapter/index.md': '# Overview\n', 'chapter/printing.md': '# Printing\n', 'chapter/stray.md': '# Stray\n' });
  assert.match(checkSidebar(sidebar, docs).join('\n'), /chapter\/stray\.md: not in the sidebar/);
});

test('refuses a label that is not the first heading', () => {
  const docs = folder({ 'chapter/index.md': '# Overview\n', 'chapter/printing.md': '# Print a form\n' });
  assert.match(checkSidebar(sidebar, docs).join('\n'), /sidebar says "Printing", the first heading "Print a form"/);
});

test('an underscore inside a name is no emphasis', () => {
  const docs = folder({ 'chapter/index.md': '# Overview\n', 'chapter/printing.md': '# zabaputil_cl_util_pdf_form\n' });
  const bar = [{ text: 'Chapter', items: [{ text: 'Overview', link: '/chapter/' }, { text: 'zabaputil_cl_util_pdf_form', link: '/chapter/printing' }] }];
  assert.deepEqual(checkSidebar(bar, docs), []);
});
