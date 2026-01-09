import 'dotenv/config';
import { parseSpec } from './parser.js';
import { planGeneration } from './planner.js';
import { generateTests } from './generator.js';
import { writeFiles } from './writer.js';
import { validateOutput } from './validator.js';

const specPath = process.argv[2];

if (!specPath) {
  console.error('❌ Spec path required');
  process.exit(1);
}

(async () => {
  const parsed = await parseSpec(specPath);
  const plan = planGeneration(parsed);
  const files = await generateTests(plan);
  writeFiles(files);
  await validateOutput(plan.outputDir);
})();
