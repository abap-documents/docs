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

// The roots of the class-based exceptions, which the libraries' exception
// classes inherit from: without them abaplint cannot resolve such a class
// in a RAISING clause of an example. Only what an example may call.
const STUBS = {
  cx_root: `CLASS cx_root DEFINITION PUBLIC ABSTRACT CREATE PUBLIC.
  PUBLIC SECTION.
    DATA previous TYPE REF TO cx_root READ-ONLY.
    DATA textid TYPE c LENGTH 32.
    METHODS constructor IMPORTING textid LIKE textid OPTIONAL previous TYPE REF TO cx_root OPTIONAL.
    METHODS get_text RETURNING VALUE(result) TYPE string.
    METHODS get_longtext RETURNING VALUE(result) TYPE string.
ENDCLASS.
CLASS cx_root IMPLEMENTATION.
  METHOD constructor.
  ENDMETHOD.
  METHOD get_text.
  ENDMETHOD.
  METHOD get_longtext.
  ENDMETHOD.
ENDCLASS.`,
};
for (const name of ['cx_static_check', 'cx_dynamic_check', 'cx_no_check']) {
  STUBS[name] = `CLASS ${name} DEFINITION PUBLIC INHERITING FROM cx_root ABSTRACT CREATE PUBLIC.
ENDCLASS.
CLASS ${name} IMPLEMENTATION.
ENDCLASS.`;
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
  for (const [name, source] of Object.entries(STUBS)) reg.addFile(new abaplint.MemoryFile(`/stubs/${name}.clas.abap`, source));
  reg.parse();
  return { reg, pins };
}

export { abaplint };
