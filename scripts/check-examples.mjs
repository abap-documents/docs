#!/usr/bin/env node
// check:examples - every fenced ABAP block of a page that is a whole class,
// a whole interface or a method body is linted by abaplint against the
// libraries at their pins: it parses, and every class, method, parameter
// and type it names exists. A method body is wrapped into a class first.
// A block with a fragment marker above its fence is skipped; the marker
// has to say why.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { DOCS, markdownFiles } from './lib/pages.mjs';
import { abapBlocks, exampleFiles } from './lib/examples.mjs';
import { libraryRegistry, abaplint } from './lib/abap.mjs';

// Every rule of abaplint runs with its defaults, except these: they judge
// what an example on a page does not have, or a style the pages do not follow.
const OFF = [
  // a page shows a class or a method body, not an object with its metadata
  'abapdoc', 'description_empty',
  // the variable that holds the result ends the example; naming it says what it is
  'unused_variables', 'single_use_expression_temp',
  // a form class: its public attributes are the data of the form, in the names of the fields
  'class_attribute_names', 'no_public_attributes', 'avoid_use',
  // the names follow the libraries: importing parameters without a prefix, some locals with one
  'local_variable_names', 'method_parameter_names', 'no_prefixes',
  // the layout of a call on a page, where a line has to be short; a body starts at column 1
  'align_parameters', 'indentation', 'in_statement_indentation', 'line_break_multiple_parameters',
  // how to write a text or declare a variable is chosen for the reader
  'no_inline_in_optional_branches', 'prefer_inline', 'prefer_string_template',
  // a loop may hold a comment that says what the caller does there
  'empty_structure',
  // texts in other languages are what some examples are about
  '7bit_ascii',
];

export const RULES = {
  ...abaplint.Config.getDefault().get().rules,
  ...Object.fromEntries(OFF.map((rule) => [rule, false])),
};

// pages: [{ name, text }] -> errors
export function checkExamples(pages, reg = libraryRegistry(RULES).reg) {
  const errors = [];
  let count = 0;
  for (const page of pages) {
    const blocks = abapBlocks(page.text);
    for (const block of blocks) {
      if ('fragment' in block.markers && block.markers.fragment.trim() === '') {
        errors.push(`${page.name}:${block.line}: a fragment marker has to say why the block cannot stand alone`);
      }
    }
    const files = exampleFiles(blocks);
    const seen = new Set();
    const added = [];
    for (const file of files) {
      if (seen.has(file.name) || reg.getObject(file.type, file.name.toUpperCase())) {
        errors.push(`${page.name}:${file.block.line}: ${file.name} is there already - give the example class another name`);
        continue;
      }
      seen.add(file.name);
      const mf = new abaplint.MemoryFile(`/examples/${file.filename}`, file.source);
      reg.addFile(mf);
      added.push({ file, mf });
    }
    reg.parse();
    for (const { file } of added) {
      count += 1;
      const obj = reg.getObject(file.type, file.name.toUpperCase());
      for (const issue of reg.findIssuesObject(obj)) {
        const row = issue.getStart().getRow() + file.offset;
        errors.push(`${page.name}:${row}: ${issue.getMessage()} (${issue.getKey()})`);
      }
    }
    for (const { mf } of added) reg.removeFile(mf);
  }
  return { errors, count };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.length > 2 ? process.argv.slice(2).map((f) => path.resolve(f)) : markdownFiles();
  const pages = files.map((file) => ({ name: path.relative(process.cwd(), file), text: fs.readFileSync(file, 'utf8') }));
  const { errors, count } = checkExamples(pages);
  for (const error of errors) console.error(`check:examples: ${error}`);
  if (errors.length > 0) process.exit(1);
  console.log(`check:examples: ${count} examples compile`);
}
