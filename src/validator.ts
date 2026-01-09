import { execSync } from 'child_process';

export async function validateOutput(dir: string) {
  execSync(`npx prettier --write ${dir}`, { stdio: 'inherit' });
  execSync(`npx playwright test --list`, { stdio: 'inherit' });
}