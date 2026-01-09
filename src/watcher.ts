import chokidar from 'chokidar';
import { exec } from 'child_process';

chokidar.watch('openapi/*.{yaml,yml,json}').on('add', path => {
  console.log(`🧠 New spec detected: ${path}`);
  exec(`npm run generate -- ${path}`);
});
