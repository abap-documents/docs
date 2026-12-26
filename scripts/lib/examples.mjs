// The fenced ABAP blocks of a page and what they are: a whole class, a whole
// interface, a method body, or a fragment that says why it cannot stand alone.

// A marker is an HTML comment on the lines right above a fence:
//   <!-- fragment: the reason -->   the block is not compiled
//   <!-- picture: <file> from <variable> -->   see scripts/pictures.mjs
const MARKER = /^<!--\s*([a-z-]+):\s*(.*?)\s*-->\s*$/;

export function abapBlocks(text) {
  const lines = text.split(/\r?\n/);
  const blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const open = /^(\s*)(```|~~~)\s*(\S*)/.exec(lines[i]);
    if (!open) continue;
    const fence = open[2];
    let end = i + 1;
    while (end < lines.length && !lines[end].trimStart().startsWith(fence)) end++;
    const lang = open[3].replace(/[{:].*$/, '').toLowerCase();
    if (lang === 'abap') {
      const markers = {};
      for (let j = i - 1; j >= 0; j--) {
        const m = MARKER.exec(lines[j].trim());
        if (!m) break;
        markers[m[1]] = m[2];
      }
      const code = lines.slice(i + 1, end).join('\n');
      blocks.push({ line: i + 1, firstLine: i + 2, code, markers, kind: kindOf(code) });
    }
    i = end;
  }
  return blocks;
}

// The statements of a block without comments, to see how it starts.
function firstStatement(code) {
  const lines = code.split('\n').filter((line) => !/^\s*(\*|")/.test(line) && line.trim() !== '');
  return lines.join(' ').trim();
}

export function kindOf(code) {
  const first = firstStatement(code);
  let m = /^CLASS\s+(\w+)\s+DEFINITION\b/i.exec(first);
  if (m) return { type: 'class', name: m[1].toLowerCase() };
  m = /^INTERFACE\s+(\w+)\b(?!\s+(LOAD|DEFERRED))/i.exec(first);
  if (m) return { type: 'interface', name: m[1].toLowerCase() };
  return { type: 'body' };
}

// The files abaplint gets for the blocks of one page: a class or interface
// as it is, a method body wrapped into the method `run` of a class.
export function exampleFiles(blocks) {
  const files = [];
  let n = 0;
  for (const block of blocks) {
    if ('fragment' in block.markers) continue;
    if (block.kind.type === 'class') {
      files.push({ block, name: block.kind.name, type: 'CLAS', filename: `${block.kind.name}.clas.abap`, source: `${block.code}\n`, offset: block.firstLine - 1 });
    } else if (block.kind.type === 'interface') {
      files.push({ block, name: block.kind.name, type: 'INTF', filename: `${block.kind.name}.intf.abap`, source: `${block.code}\n`, offset: block.firstLine - 1 });
    } else {
      n += 1;
      const name = `zcl_docs_example_${n}`;
      const head = [
        `CLASS ${name} DEFINITION PUBLIC FINAL CREATE PUBLIC.`,
        '  PUBLIC SECTION.',
        '    METHODS run RAISING cx_static_check.',
        'ENDCLASS.',
        `CLASS ${name} IMPLEMENTATION.`,
        '  METHOD run.',
      ];
      const source = [...head, block.code, '  ENDMETHOD.', 'ENDCLASS.', ''].join('\n');
      files.push({ block, name, type: 'CLAS', filename: `${name}.clas.abap`, source, offset: block.firstLine - 1 - head.length });
    }
  }
  return files;
}
