// The pages of the site and the sidebar that lists them.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './pins.mjs';

export const DOCS = path.join(ROOT, 'docs');

// Every entry of a sidebar with a link, groups flattened, with the texts of
// the groups it stands in.
export function sidebarEntries(sidebar, groups = []) {
  const result = [];
  for (const item of sidebar) {
    if (item.link) result.push({ text: item.text, link: item.link, groups });
    if (item.items) result.push(...sidebarEntries(item.items, [...groups, item.text]));
  }
  return result;
}

// The Markdown file of a link of the sidebar: /a/ -> a/index.md, /a/b -> a/b.md
export function fileOfLink(link, docsDir = DOCS) {
  let rel = link.replace(/^\//, '').replace(/#.*$/, '').replace(/\.(html|md)$/, '');
  if (rel === '' || rel.endsWith('/')) rel += 'index';
  return path.join(docsDir, `${rel}.md`);
}

// The link of a Markdown file, the inverse of fileOfLink
export function linkOfFile(file, docsDir = DOCS) {
  const rel = path.relative(docsDir, file).split(path.sep).join('/').replace(/\.md$/, '');
  if (rel === 'index') return '/';
  if (rel.endsWith('/index')) return `/${rel.slice(0, -'index'.length)}`;
  return `/${rel}`;
}

// Every Markdown page under docs/, without the folders VitePress does not
// render as pages.
export function markdownFiles(docsDir = DOCS) {
  const result = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || (dir === docsDir && entry.name === 'public')) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) result.push(full);
    }
  };
  walk(docsDir);
  return result.sort();
}

// Front matter and body of a page.
export function splitPage(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!match) return { frontmatter: {}, body: text };
  const frontmatter = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (kv) frontmatter[kv[1]] = kv[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return { frontmatter, body: text.slice(match[0].length) };
}

// The text of the first heading of a page, without Markdown.
export function firstHeading(body) {
  let fence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^(```|~~~)/.test(line)) fence = !fence;
    if (fence) continue;
    const m = /^#\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) return plainText(m[1]);
  }
  return undefined;
}

export function plainText(markdown) {
  return markdown
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\*{1,2}([^*]+)\*{1,2}/g, '$1')
    // an underscore inside a word is no emphasis (CommonMark)
    .replace(/(^|[^\w])_{1,2}([^_]+)_{1,2}(?=[^\w]|$)/g, '$1$2')
    .trim();
}
