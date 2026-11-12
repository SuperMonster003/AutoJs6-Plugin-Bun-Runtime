import {readFileSync, writeFileSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
// host.pdf is Node's pdf module (3-Paper PDF P1.5, board Q28 (A)): the shared facade of node_bridge_sources.cpp and the
// namespace of pdf.d.ts, as RuntimePdf.
const NL = String.fromCharCode(10), CR = String.fromCharCode(13);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const node = resolve(root, '../AutoJs6-Plugin-NodeJs-Runtime');
const read = file => readFileSync(file, 'utf8').replaceAll(CR + NL, NL);
function update(file, kind, body, anchor) {
  const path = resolve(root, file), text = read(path);
  const begin = '// BEGIN GENERATED PDF ' + kind, end = '// END GENERATED PDF ' + kind;
  const block = begin + NL + body + end;
  const a = text.indexOf(begin), z = text.indexOf(end, a);
  let result;
  if (a >= 0) { assert(z > a); result = text.slice(0, a) + block + text.slice(z + end.length); }
  else { assert.equal(text.split(anchor).length, 2, file + ' has one ' + anchor); result = text.replace(anchor, () => block + NL + NL + anchor); }
  assert(result.includes(block));
  if (process.argv.includes('--check')) assert.equal(result, text, file + ' differs from Node PDF'); else writeFileSync(path, result);
}
const source = read(resolve(node, 'app/src/main/cpp/node_bridge_sources.cpp'));
const a = source.indexOf('  // Shared PDF facade'), z = source.indexOf('  // End shared PDF facade.', a);
assert(a >= 0 && z > a);
update('app/src/main/assets/autojs6/host-client.mjs', 'FACADE', source.slice(a, z) + '  // End shared PDF facade.' + NL, 'export async function createHostClient');
const types = read(resolve(node, 'docs/nodejs/types/autojs6-node/pdf.d.ts'));
const start = types.indexOf('  namespace pdf {'), stop = types.indexOf(NL + '  const pdf:', start);
assert(start >= 0 && stop > start);
const namespace = types.slice(start, stop).replace('  namespace pdf', 'export namespace RuntimePdf') + NL;
assert(!/AutoJs6Node[.]|[^A-Za-z_]pdf[.][A-Z]/.test(namespace));
update('app/src/main/assets/autojs6/host-client.d.mts', 'TYPES', namespace, 'export interface HostClient {');
console.log('Node/Bun PDF factory and types match');
