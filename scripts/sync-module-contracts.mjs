// Read the current browser API from the same committed host as the docs snapshot.
import {execFileSync} from 'node:child_process';
import {readFile, writeFile} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (args.length !== 2 || args[0] !== '--source') throw new Error('Usage: node scripts/sync-module-contracts.mjs --source /path/to/gravewright');
const source = resolve(args[1]);
const git = (...values) => execFileSync('git', ['-c', `safe.directory=${source.replaceAll('\\', '/')}`, '-C', source, ...values], {encoding: 'utf8', maxBuffer: 8 * 1024 * 1024});
const sourceRevision = git('rev-parse', 'HEAD').trim();
const committed = path => git('show', `${sourceRevision}:${path}`);
const hostVersion = committed('pyproject.toml').match(/^version\s*=\s*"([^"]+)"/m)?.[1];
const catalog = JSON.parse(await readFile(resolve(root, 'content/reference/catalog.json'), 'utf8'));
if (hostVersion !== catalog.version || sourceRevision !== catalog.sourceRevision) throw new Error('Synchronize project docs from this committed host first.');
const frontend = JSON.parse(committed('gravewright/modules/contracts/frontend.json'));
await writeFile(resolve(root, 'content/module-contracts.json'), JSON.stringify({hostVersion, sourceRevision, frontend}, null, 2) + '\n');
console.log(`Synchronized browser module API ${frontend.version} from Gravewright ${hostVersion} (${sourceRevision.slice(0, 7)}).`);
