import { test } from 'node:test';
import assert from 'node:assert/strict';
import { libraryRegistry } from '../scripts/lib/abap.mjs';
import { samplesOf, samplesBody } from '../scripts/lib/samples.mjs';

const { reg } = libraryRegistry({});
const readme = '# samples\n\n## The samples\n\n### A letter - abap-pdf\n\n`zabaputil_cl_util_smp_letter` - two pages\nof a letter.\n\n<img width="300" alt="The letter" src="docs/letter.png" />\n\n## Installation\n';
const pin = { repository: 'https://github.com/abap-documents/samples', commit: '0123456789abcdef0123456789abcdef01234567' };

test('reads a sample of the README: title, libraries, class, text, picture', () => {
  assert.deepEqual(samplesOf(readme), [{ title: 'A letter', libraries: ['abap-pdf'], cls: 'zabaputil_cl_util_smp_letter', text: 'Two pages of a letter.', picture: { alt: 'The letter', src: 'docs/letter.png' } }]);
});

test('a moved pin changes the page, so check:samples refuses the old one', () => {
  const moved = { ...pin, commit: 'fedcba9876543210fedcba9876543210fedcba98' };
  assert.notEqual(samplesBody(reg, pin, readme), samplesBody(reg, moved, readme));
});

test('refuses a sample whose class is not in the repository', () => {
  assert.throws(() => samplesBody(reg, pin, readme.replace('smp_letter', 'smp_nothing')), /not in src/);
});
