import fs from 'fs';
import path from 'path';

export function writeFiles(files: any[]) {
  for (const file of files) {
    fs.mkdirSync(path.dirname(file.path), { recursive: true });
    fs.writeFileSync(file.path, file.content);
  }
}
