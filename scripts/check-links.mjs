#!/usr/bin/env node
// check:links - reads the built site (docs/.vitepress/dist): every internal
// link and image has a target, an anchor a heading of that id, and every
// link into a repository of the family points to a file or folder that
// exists at the pin (.deps/<name>; this repository: its working tree).

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, readPins, readManifestPin, depDir } from './lib/pins.mjs';

export const BASE = '/docs/';
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist');

function htmlFiles(dir) {
  const result = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...htmlFiles(full));
    else if (entry.name.endsWith('.html')) result.push(full);
  }
  return result;
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function links(html) {
  const result = [];
  for (const m of html.matchAll(/<(a|img|link|script|source)\b[^>]*?\s(href|src)="([^"]*)"/gi)) result.push(decode(m[3]));
  return result;
}

function ids(html) {
  return new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((m) => decode(m[1])));
}

// repositories: [{ repo: 'owner/name', dir }]
export function checkLinks(dist, repositories, base = BASE) {
  const errors = [];
  let count = 0;
  const cache = new Map();
  const page = (file) => {
    if (!cache.has(file)) cache.set(file, fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null);
    return cache.get(file);
  };
  const target = (pathname) => {
    let rel = pathname.slice(base.length);
    try { rel = decodeURIComponent(rel); } catch { /* as it is */ }
    const candidates = rel === '' || rel.endsWith('/') ? [`${rel}index.html`] : [rel, `${rel}.html`, `${rel}/index.html`];
    return candidates.map((c) => path.join(dist, c)).find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
  };
  for (const file of htmlFiles(dist)) {
    const from = path.relative(dist, file);
    const html = page(file);
    const fromUrl = new URL(`https://site${base}${from.split(path.sep).join('/')}`);
    for (const link of links(html)) {
      if (/^(mailto:|javascript:|data:)/.test(link)) continue;
      count += 1;
      const url = new URL(link, fromUrl);
      if (url.host === 'site') {
        if (!url.pathname.startsWith(base)) { errors.push(`${from}: ${link} is outside the site`); continue; }
        const to = target(url.pathname);
        if (!to) { errors.push(`${from}: ${link} has no target`); continue; }
        if (url.hash.length > 1 && to.endsWith('.html')) {
          const id = decodeURIComponent(url.hash.slice(1));
          if (!ids(page(to)).has(id)) errors.push(`${from}: ${link} - no heading #${id}`);
        }
        continue;
      }
      if (url.host !== 'github.com') continue;
      const m = /^\/([^/]+)\/([^/]+)(?:\/(blob|tree|raw)\/([^/]+)\/?(.*))?$/.exec(url.pathname);
      if (!m) continue;
      const repo = repositories.find((r) => r.repo.toLowerCase() === `${m[1]}/${m[2]}`.toLowerCase());
      if (!repo || !m[3]) continue;
      const rel = decodeURIComponent(m[5] ?? '');
      if (!fs.existsSync(path.join(repo.dir, rel))) errors.push(`${from}: ${link} - ${rel} is not in ${repo.repo} at its pin`);
    }
  }
  return { errors, count };
}

export function familyRepositories() {
  const result = [...readPins(), readManifestPin()].map((pin) => ({ repo: new URL(pin.repository).pathname.slice(1).replace(/\.git$/, ''), dir: depDir(pin.name) }));
  result.push({ repo: 'abap-documents/docs', dir: ROOT });
  return result;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!fs.existsSync(DIST)) {
    console.error('check:links: build the site first - npm run docs:build');
    process.exit(2);
  }
  const { errors, count } = checkLinks(DIST, familyRepositories());
  for (const error of errors) console.error(`check:links: ${error}`);
  if (errors.length > 0) process.exit(1);
  console.log(`check:links: ${count} links have a target`);
}
