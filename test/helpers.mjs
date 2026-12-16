import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// A folder with the given files: { 'a/b.md': 'text' }
export function folder(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-test-'));
  for (const [name, content] of Object.entries(files)) {
    const file = path.join(dir, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
  return dir;
}
