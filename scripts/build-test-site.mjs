import { readFile, rename, writeFile, copyFile } from 'node:fs/promises';
import './build.mjs';

const directory = 'dist/server/';
const draftsFile = process.argv[2];
const drafts = draftsFile ? JSON.parse(await readFile(draftsFile, 'utf8')) : {};
if (!drafts || Array.isArray(drafts) || typeof drafts !== 'object' ||
    !Object.values(drafts).every(value => value && !Array.isArray(value) && typeof value === 'object')) {
  throw Error('Draft catalog must map existing product IDs to field changes.');
}
await rename(directory + 'index.js', directory + 'app-worker.js');
await copyFile('server/review-worker.mjs', directory + 'review-worker.mjs');
await writeFile(directory + 'index.js',
  'import app from "./app-worker.js";\nimport { reviewWorker } from "./review-worker.mjs";\nexport default reviewWorker(app, ' +
  JSON.stringify(drafts) + ');\n');
