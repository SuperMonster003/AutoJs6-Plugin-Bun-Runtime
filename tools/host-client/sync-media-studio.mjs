import {readFileSync, writeFileSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
// host.video / host.audio are Node's video / audio modules (3-Slate Studio P1.6): the shared facade of node_bridge_sources.cpp
// and the namespaces of video.d.ts / audio.d.ts, as RuntimeVideo / RuntimeAudio.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const node = resolve(root, '../AutoJs6-Plugin-NodeJs-Runtime');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
function update(file, kind, body, anchor) {
  const path = resolve(root, file), text = read(path);
  const begin = '// BEGIN GENERATED MEDIA STUDIO ' + kind, end = '// END GENERATED MEDIA STUDIO ' + kind;
  const block = begin + '\n' + body + end;
  const result = text.includes(begin) ? text.replace(new RegExp(begin + '[\\s\\S]*?' + end), () => block) : text.replace(anchor, block + '\n\n' + anchor);
  assert(result.includes(block));
  if (process.argv.includes('--check')) assert.equal(result, text, file + ' differs from Node MEDIA STUDIO'); else writeFileSync(path, result);
}
const source = read(resolve(node, 'app/src/main/cpp/node_bridge_sources.cpp'));
const a = source.indexOf('  // Shared media studio facade'), z = source.indexOf('  // End shared media studio facade.', a);
assert(a >= 0 && z > a);
update('app/src/main/assets/autojs6/host-client.mjs', 'FACADE', source.slice(a, z) + '  // End shared media studio facade.\n', 'export async function createHostClient');
function namespace(module, name) {
  const types = read(resolve(node, 'docs/nodejs/types/autojs6-node/' + module + '.d.ts'));
  const start = types.indexOf('  namespace ' + module + ' {'), end = types.indexOf('\n  const ' + module + ':', start);
  assert(start >= 0 && end > start);
  return types.slice(start, end).replace('  namespace ' + module, 'export namespace ' + name)
    .replace(/\bvideo\.(?=[A-Z])/g, 'RuntimeVideo.').replaceAll('AutoJs6Node.ImageHandle', 'ImageHandle') + '\n';
}
assert(!/AutoJs6Node\./.test(namespace('video', 'RuntimeVideo') + namespace('audio', 'RuntimeAudio')));
update('app/src/main/assets/autojs6/host-client.d.mts', 'TYPES', namespace('video', 'RuntimeVideo') + '\n' + namespace('audio', 'RuntimeAudio'), 'export interface HostClient {');
console.log('Node/Bun MEDIA STUDIO factories and types match');
