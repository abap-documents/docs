#!/usr/bin/env node
// The sidebar against the pages: every entry of the sidebar has a page,
// every page is in the sidebar, and the text of an entry is the first
// heading of its page. The home page (layout: home) is not in the sidebar.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { DOCS, sidebarEntries, fileOfLink, markdownFiles, splitPage, firstHeading } from './lib/pages.mjs';

export function checkSidebar(sidebar, docsDir = DOCS) {
  const errors = [];
  const listed = new Map();
  for (const entry of sidebarEntries(sidebar)) {
    const file = fileOfLink(entry.link, docsDir);
    const rel = path.relative(docsDir, file);
    if (listed.has(file)) errors.push(`${rel}: listed twice in the sidebar`);
    listed.set(file, entry);
    if (!fs.existsSync(file)) {
      errors.push(`sidebar entry "${entry.text}" (${entry.link}): no page ${rel}`);
      continue;
    }
    const heading = firstHeading(splitPage(fs.readFileSync(file, 'utf8')).body);
    if (heading === undefined) errors.push(`${rel}: no first heading`);
    else if (heading !== entry.text) errors.push(`${rel}: sidebar says "${entry.text}", the first heading "${heading}"`);
  }
  for (const file of markdownFiles(docsDir)) {
    if (listed.has(file)) continue;
    const { frontmatter } = splitPage(fs.readFileSync(file, 'utf8'));
    if (frontmatter.layout === 'home') continue;
    errors.push(`${path.relative(docsDir, file)}: not in the sidebar`);
  }
  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { sidebar } = await import('../docs/.vitepress/sidebar.mjs');
  const errors = checkSidebar(sidebar);
  for (const error of errors) console.error(`sidebar: ${error}`);
  if (errors.length > 0) process.exit(1);
  console.log('sidebar: every entry has its page, every page its entry');
}
