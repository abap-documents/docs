// The ABAP of the libraries at their pins, parsed once by abaplint.

import fs from 'node:fs';
import path from 'node:path';
import * as abaplint from '@abaplint/core';
import { readPins, depDir, requireDeps } from './pins.mjs';

// The libraries that have ABAP sources under src/.
export function abapLibraries() {
  return readPins().filter((pin) => fs.existsSync(path.join(depDir(pin.name), 'src')));
}

// The source files of a library: what abapGit installs, without unit tests.
export function sourceFiles(name) {
  const result = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(abap|xml)$/.test(entry.name) && !/\.testclasses\.abap$/.test(entry.name)) result.push(full);
    }
  };
  walk(path.join(depDir(name), 'src'));
  return result.sort();
}

export function config(rules) {
  const conf = abaplint.Config.getDefault().get();
  conf.syntax.version = abaplint.Version.v750;
  conf.syntax.errorNamespace = '^(Z|Y|LCL_|TY_|LIF_)';
  conf.global.files = '/**/*.*';
  conf.rules = rules;
  return new abaplint.Config(JSON.stringify(conf));
}

// A registry with every library's sources, parsed.
export function libraryRegistry(rules = {}) {
  const pins = requireDeps(abapLibraries().map((pin) => pin.name));
  const reg = new abaplint.Registry(config(rules));
  for (const pin of pins) {
    for (const file of sourceFiles(pin.name)) {
      reg.addFile(new abaplint.MemoryFile(`/${pin.name}/${path.basename(file)}`, fs.readFileSync(file, 'utf8')));
    }
  }
  reg.parse();
  return { reg, pins };
}

export { abaplint };
