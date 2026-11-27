import test from 'node:test';
import assert from 'node:assert/strict';
import {createHostClient, HOST_API_METHODS} from '../../app/src/main/assets/autojs6/host-client.mjs';

// host.video / host.audio are the facade of Node's video / audio modules (tools/host-client/sync-media-studio.mjs keeps them
// equal). Every call is an automation task of mediastudio.control (start, then poll for the result) on one client of the
// host's media_studio route: start answers an operation id whose progress / resolve / reject / event come from poll. A packaged
// application (rejectOf) answers the calls it does not run with a reject.
function backend(grants, rejectOf = () => null) {
  const transports = new Map(), clients = new Map(), starts = []; let next = 0;
  const send = (client, id, type, value) => clients.get(client)?.push({id, data: Buffer.from(JSON.stringify({type, value})).toString('base64'), last: true});
  function studio(method, args) {
    if (method === 'open') { const id = 'client-' + ++next; clients.set(id, []); return {id}; }
    if (method === 'close') return clients.delete(args[0]);
    if (method === 'poll') {
      const queued = clients.get(args[0]), found = queued.filter(x => args[1].includes(x.id));
      clients.set(args[0], queued.filter(x => !found.includes(x)));
      return found;
    }
    assert.equal(method, 'start');
    const [client, name, input] = args, id = 'op-' + ++next;
    starts.push({name, input, id});
    const rejected = rejectOf(name);
    if (rejected) {
      send(client, id, 'reject', rejected);
    } else if (name === 'video.record') {
      send(client, id, 'resolve', {id: 'rec-1', path: '/sdcard/Movies/AutoJs6/a.mp4'});
    } else if (name === 'record.stop') {
      const info = {id: input[0], path: '/sdcard/Movies/AutoJs6/a.mp4', reason: 'script', durationMillis: 5000, sizeBytes: 1234};
      send(client, id, 'resolve', info);
      // The onStop event of the recording follows on the operation of video.record.
      send(client, starts.find(x => x.name === 'video.record').id, 'event', info);
    } else if (name === 'video.trim') {
      send(client, id, 'progress', {percent: 40, stage: 'encode', etaMillis: 30, taskId: 9});
      send(client, id, 'progress', {percent: 100, stage: 'done', etaMillis: 0, taskId: 9});
      send(client, id, 'resolve', {path: '/sdcard/Movies/AutoJs6/b.mp4', durationMillis: 3000, taskId: 9});
    } else if (name === 'audio.convert') {
      send(client, id, 'reject', {code: 'PLUGIN_UNAVAILABLE', message: '3-Slate Studio is not installed'});
    } else if (name === 'video.probe') {
      send(client, id, 'reject', {code: 'IO_ERROR', message: 'cannot read', taskId: 11});
    } else send(client, id, 'resolve', name.endsWith('isAvailable') ? true : name.endsWith('tasks') ? [] : 0);
    return {id};
  }
  return {starts, clients, async fetch(url, init) {
    const capability = url.split('/').at(-1);
    if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: grants,
      limits: {maxRequestBytes: 65536, maxResultBytes: 262144, maxCallsPerExecution: 1024, maxConcurrentCalls: 4, callTimeoutMillis: 10000}});
    if (!grants.includes(capability)) return Response.json({ok: false, capability, error: {code: 'NOT_GRANTED', message: 'Capability is not granted for this execution'}}, {status: 403});
    assert.equal(capability, 'mediastudio.control');
    const request = JSON.parse(init.body);
    let value;
    if (request.action === 'poll') { value = {done: true, value: transports.get(request.id)}; transports.delete(request.id); }
    else {
      assert.equal(request.action, 'start'); assert.equal(request.timeoutMs, 10000); assert.equal(request.module, undefined);
      const id = 'transport-' + ++next; transports.set(id, studio(request.method, request.args)); value = {id};
    }
    return Response.json({ok: true, capability, result: {value}});
  }};
}
const client = (grants, rejectOf) => { const fake = backend(grants, rejectOf); return createHostClient({socket: '/media-studio.sock', fetch: fake.fetch}).then(host => ({host, fake})); };

test('host.video / host.audio are the Node modules over mediastudio.control', async () => {
  assert.deepEqual(HOST_API_METHODS['mediastudio.control'], ['open', 'start', 'poll', 'cancel', 'close']);
  const {host} = await client(['device.info']);
  assert.deepEqual(Object.keys(host.video).slice(0, 8), ['MediaStudioError', 'isAvailable', 'version', 'tasks', 'cancelAll', 'record', 'probe', 'probeAsync']);
  assert.equal(host.video.subtitles.parse.length, 0);
  assert.deepEqual(Object.keys(host.audio), ['MediaStudioError', 'isAvailable', 'version', 'tasks', 'cancelAll', 'record', 'probe', 'probeAsync',
    'trim', 'trimAsync', 'concat', 'concatAsync', 'mix', 'mixAsync', 'volume', 'volumeAsync', 'convert', 'convertAsync', 'speed', 'speedAsync']);
  assert.equal(host.video.MediaStudioError, host.audio.MediaStudioError);
  assert(Object.isFrozen(host.video) && Object.isFrozen(host.audio));
  await assert.rejects(host.video.isAvailable(), error => error instanceof host.video.MediaStudioError && error.code === 'NOT_GRANTED'
    && error.capability === 'mediastudio.control' && error.taskId === null);
});

test('a screen recording answers a frozen handle, stop resolves its result and onStop runs once after it', async () => {
  const {host, fake} = await client(['mediastudio.control']);
  assert.equal(await host.video.isAvailable(), true);
  let stopped;
  const done = new Promise(resolve => { stopped = resolve; });
  const recording = await host.video.record(null, {audio: 'none', onStop: info => stopped(info)});
  assert(Object.isFrozen(recording));
  assert.deepEqual([recording.id, recording.path], ['rec-1', '/sdcard/Movies/AutoJs6/a.mp4']);
  assert.equal(typeof recording.capture, 'function');
  const result = await recording.stop();
  assert.equal(result.durationMillis, 5000);
  assert.equal((await done).reason, 'script');
  // The callback travels as a marker; Rhino's arguments are kept, trailing undefined is dropped.
  assert.deepEqual(fake.starts.slice(0, 3).map(x => [x.name, x.input]), [
    ['video.isAvailable', []],
    ['video.record', [null, {audio: 'none', onStop: {__autojs6Callback: true}}]],
    ['record.stop', ['rec-1']],
  ]);
  assert.equal(fake.clients.size, 1);
});

test('a processing call reports progress to onProgress and settles its Promise; rejections are MediaStudioError', async () => {
  const {host} = await client(['mediastudio.control']);
  const seen = [];
  const result = await host.video.trim('/sdcard/a.mp4', {start: 1000, end: 4000, onProgress: progress => seen.push(progress.percent + ':' + progress.stage)}, 'b.mp4');
  assert.deepEqual(seen, ['40:encode', '100:done']);
  assert.deepEqual(result, {path: '/sdcard/Movies/AutoJs6/b.mp4', durationMillis: 3000, taskId: 9});
  await assert.rejects(host.audio.convert('/sdcard/a.wav', {format: 'm4a'}), error => error instanceof host.audio.MediaStudioError
    && error.name === 'MediaStudioError' && error.code === 'PLUGIN_UNAVAILABLE' && String(error) === 'MediaStudioError [PLUGIN_UNAVAILABLE]: 3-Slate Studio is not installed');
  await assert.rejects(host.video.probe('/sdcard/missing.mp4'), error => error.code === 'IO_ERROR' && error.taskId === 11);
  await assert.rejects(host.video.trim('/sdcard/a.mp4', {start: 0n}), error => error.code === 'INVALID_OPTIONS');
});

// A packaged application (AutoJs6 6.8.1, inrt-slim D55, D65, Q221) has no processing part: the host rejects every call but
// record with PACKAGED_APP_UNAVAILABLE. isAvailable answers false and cancelAll 0 there, as Rhino's do; the rest rejects.
test('a packaged application answers isAvailable false and cancelAll 0, rejects the processing calls and still records', async () => {
  const packaged = name => name.endsWith('.record') || name === 'record.stop' ? null
    : {code: 'PACKAGED_APP_UNAVAILABLE', message: name + ': only available in AutoJs6, not in packaged applications.'};
  const {host} = await client(['mediastudio.control'], packaged);
  for (const module of [host.video, host.audio]) {
    assert.equal(await module.isAvailable(), false);
    assert.equal(await module.cancelAll(), 0);
    await assert.rejects(module.version(), error => error instanceof module.MediaStudioError && error.code === 'PACKAGED_APP_UNAVAILABLE'
      && error.message.endsWith('.version: only available in AutoJs6, not in packaged applications.'));
    await assert.rejects(module.tasks(), {code: 'PACKAGED_APP_UNAVAILABLE'});
    await assert.rejects(module.trim('/sdcard/a.mp4', {start: 0, end: 1000}), {code: 'PACKAGED_APP_UNAVAILABLE'});
  }
  await assert.rejects(host.video.subtitles.parse('/sdcard/a.srt'), {code: 'PACKAGED_APP_UNAVAILABLE'});
  const recording = await host.video.record(null, {audio: 'none'});
  assert.deepEqual([recording.id, (await recording.stop()).reason], ['rec-1', 'script']);
  // The argument checks of isAvailable and cancelAll and other failures still reject.
  const other = await client(['mediastudio.control'], name => ({code: name === 'audio.isAvailable' ? 'INVALID_OPTIONS' : 'INTERNAL_ERROR', message: 'late'}));
  await assert.rejects(other.host.audio.isAvailable('x'), {code: 'INVALID_OPTIONS'});
  await assert.rejects(other.host.video.cancelAll(), {code: 'INTERNAL_ERROR'});
});
