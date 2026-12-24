// Lists everything that must be fixed before a release: entries marked "sample": true and
// "[TO CONFIRM" placeholders in src/data/*.json and src/content/**/*.md.
// Usage: npm run check:release   (exit code 1 if anything is left)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(json|md)$/.test(name)) files.push(path);
  }
};
walk(join(root, 'src', 'data'));
walk(join(root, 'src', 'content'));

const problems = [];
for (const file of files) {
  const rel = relative(root, file).replaceAll('\\', '/');
  const text = readFileSync(file, 'utf8');
  if (file.endsWith('.json')) {
    const data = JSON.parse(text);
    const entries = Array.isArray(data) ? data : [data];
    for (const entry of entries) {
      if (entry.sample === true) {
        problems.push(
          `${rel}: "${entry.id ?? rel}" is sample data (${entry.live ? 'live' : 'hidden'})`,
        );
      }
    }
  }
  text.split('\n').forEach((line, i) => {
    if (line.includes('[TO CONFIRM')) problems.push(`${rel}:${i + 1}: ${line.trim()}`);
  });
}

if (problems.length === 0) {
  console.log('Release check passed: no sample data and no [TO CONFIRM] placeholders.');
} else {
  console.log(`Release check: ${problems.length} item(s) to fix before publishing:\n`);
  for (const problem of problems) console.log(`  - ${problem}`);
  process.exitCode = 1;
}
