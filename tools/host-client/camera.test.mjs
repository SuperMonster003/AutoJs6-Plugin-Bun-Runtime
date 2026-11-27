import test from 'node:test';
import assert from 'node:assert/strict';
import {createHostClient, HOST_API_METHODS} from '../../app/src/main/assets/autojs6/host-client.mjs';

// host.camera is the facade of Node's camera module (tools/host-client/sync-camera.mjs keeps them equal). Every camera call
// is an automation task of camera.control (start, then poll for the result), and so is the recycle of each frame and of a
// picture (host.camera.recycle): the host's camera.recycle needs no image grant (Q31 (b) / Q33 (a)), and camera.control calls
// stay out of the ordinary-call budget (Q32 (a)).
function backend(grants) {
  const transports = new Map(), clients = new Map(), sessions = new Map(), calls = [], recycled = [], bodies = []; let next = 0;
  const image = (width = 640, height = 480) => { const id = 'image-' + ++next; return {id, __autojs6ImageHandle: id, channels: 4, width, height}; };
  const send = (client, id, type, value) => clients.get(client)?.push({id, data: Buffer.from(JSON.stringify({type, value})).toString('base64'), last: true});
  function camera(method, args) {
    if (method === 'open') { const id = 'client-' + ++next; clients.set(id, []); return {id}; }
    if (method === 'close') return clients.delete(args[0]);
    if (method === 'frame') {
      assert.equal(args.length, 1);
      const session = sessions.get(args[0]);
      return session?.analyzing && session.frames.length ? session.frames.shift() : null;
    }
    if (method === 'poll') {
      const queued = clients.get(args[0]), found = queued.filter(x => args[1].includes(x.id));
      clients.set(args[0], queued.filter(x => !found.includes(x)));
      return found;
    }
    if (method === 'cancel') return true;
    if (method === 'recycle') {
      assert.equal(args.length, 1);
      assert.equal(args[0].__autojs6ImageHandle, args[0].id);
      recycled.push(args[0].id);
      return true;
    }
    assert.equal(method, 'start');
    const [client, name, input] = args, id = 'op-' + ++next;
    if (name === 'openSession') {
      const session = {id, client, options: input[0], analyzing: false, frames: []};
      sessions.set(id, session);
      for (let seq = 1; seq <= 3; seq++) session.frames.push({image: image(), meta: {seq, width: 640, height: 480, rotationDegrees: 90, upright: true, mirrored: false, timestamp: seq * 33, facing: 'back', dropped: 0}});
      send(client, id, 'resolve', {id, holder: 'script-7'});
    } else if (name.startsWith('session.')) {
      const session = sessions.get(input[0]);
      if (name === 'session.analyze') session.analyzing = true;
      if (name === 'session.stopAnalysis') session.analyzing = false;
      if (name === 'session.close') { session.analyzing = false; send(client, session.id, 'close', 'script'); }
      send(client, id, 'resolve', name === 'session.capture' ? image(4000, 3000) : true);
    } else send(client, id, 'resolve', name === 'capture' ? image(4000, 3000) : name === 'list' ? [{id: '0', facing: 'back'}] : true);
    return {id};
  }
  return {calls, recycled, bodies, clients, async fetch(url, init) {
    const capability = url.split('/').at(-1);
    if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: grants,
      limits: {maxRequestBytes: 65536, maxResultBytes: 262144, maxCallsPerExecution: 1024, maxConcurrentCalls: 4, callTimeoutMillis: 10000}});
    if (!grants.includes(capability)) return Response.json({ok: false, capability, error: {code: 'NOT_GRANTED', message: 'Capability is not granted for this execution'}}, {status: 403});
    const request = JSON.parse(init.body);
    if (capability === 'image.process' || capability === 'image.files') {
      bodies.push(init.body); assert.equal(request.method, 'recycle'); recycled.push(request.args[0].id);
      return Response.json({ok: true, capability, result: {value: true}});
    }
    assert.equal(capability, 'camera.control'); calls.push(request);
    let value;
    if (request.action === 'poll') { value = {done: true, value: transports.get(request.id)}; transports.delete(request.id); }
    else { assert.equal(request.action, 'start'); const id = 'transport-' + ++next; transports.set(id, camera(request.method, request.args)); value = {id}; }
    return Response.json({ok: true, capability, result: {value}});
  }};
}
const client = grants => { const fake = backend(grants); return createHostClient({socket: '/camera.sock', fetch: fake.fetch}).then(host => ({host, fake})); };
const until = async (condition, label) => {
  for (let n = 0; n < 400; n++) { if (condition()) return; await new Promise(resolve => setTimeout(resolve, 5)); }
  assert.fail('timed out waiting for ' + label);
};

test('host.camera is the Node camera module over camera.control', async () => {
  assert.deepEqual(HOST_API_METHODS['camera.control'], ['open', 'start', 'poll', 'cancel', 'close', 'frame', 'recycle']);
  const {host} = await client(['device.info']);
  assert.deepEqual(Object.keys(host.camera), ['CameraError', 'isAvailable', 'capabilities', 'list', 'requestPermission', 'capture', 'captureAsync', 'open', 'recycle']);
  await assert.rejects(host.camera.isAvailable(), error => error instanceof host.camera.CameraError && error.code === 'NOT_GRANTED' && error.capability === 'camera.control');
});

test('the frame loop recycles every frame with camera.recycle under camera.control alone', async () => {
  const {host, fake} = await client(['camera.control']);
  assert.equal(await host.camera.isAvailable(), true);
  assert.deepEqual(await host.camera.list(), [{id: '0', facing: 'back'}]);
  const session = await host.camera.open({resolution: '640x480'}), seen = [];
  assert.equal(session.holder, 'script-7');
  await new Promise(resolve => session.analyze((image, meta) => { seen.push(image.width + ':' + meta.seq); if (seen.length === 3) resolve(); }));
  await until(() => fake.recycled.length === 3, 'three recycles');
  assert.deepEqual(seen, ['640:1', '640:2', '640:3']);
  assert.equal(new Set(fake.recycled).size, 3);
  assert.deepEqual(fake.bodies, []);
  const recycles = fake.calls.filter(x => x.action === 'start' && x.method === 'recycle');
  assert.equal(recycles.length, 3);
  assert(recycles.every(x => x.timeoutMs === 5000 && x.args.length === 1));
  const picture = await session.capture();
  assert.equal(picture.width, 4000);
  // The picture is the script's: host.camera.recycle frees it under camera.control, without any image call.
  assert.equal(await host.camera.recycle(picture), true);
  assert.deepEqual(fake.recycled.slice(3), [picture.id]);
  assert.deepEqual(fake.bodies, []);
  const reasons = []; session.on('close', reason => reasons.push(reason));
  await session.close();
  await until(() => reasons.length === 1, 'close event');
  assert.deepEqual(reasons, ['script']);
  assert(fake.calls.filter(x => x.action === 'start' && x.method !== 'recycle').every(x => x.timeoutMs === 10000));
  assert(fake.calls.some(x => x.method === 'frame'));
});

test('host.camera.recycle frees a picture of capture under camera.control alone and rejects non-handles locally', async () => {
  const {host, fake} = await client(['camera.control']);
  const picture = await host.camera.capture();
  assert.equal(picture.height, 3000);
  assert.equal(await host.camera.recycle(picture), true);
  assert.deepEqual(fake.recycled, [picture.id]);
  const recycles = fake.calls.filter(x => x.action === 'start' && x.method === 'recycle');
  assert.equal(recycles.length, 1);
  assert(recycles.every(x => x.timeoutMs === 5000 && x.args.length === 1));
  for (const value of [undefined, null, 'image-1', 7]) {
    await assert.rejects(host.camera.recycle(value), error => error instanceof host.camera.CameraError && error.code === 'INVALID_ARGUMENT');
  }
  assert.equal(fake.calls.filter(x => x.method === 'recycle').length, 1, 'non-handles never reach the host');
  assert.deepEqual(fake.bodies, []);
});

test('an image grant changes nothing: frames are still recycled through camera.control', async () => {
  const {host, fake} = await client(['camera.control', 'image.process', 'image.files']);
  const session = await host.camera.open();
  let frames = 0;
  await new Promise(resolve => session.analyze(() => { if (++frames === 3) resolve(); }));
  await until(() => fake.recycled.length === 3, 'three recycles');
  assert.deepEqual(fake.bodies, []);
  assert.equal((await session.capture()).height, 3000);
  await assert.rejects(session.preview(), error => error.code === 'UNSUPPORTED');
  await session.close();
});

// A packaged application (AutoJs6 6.8.1, inrt-slim D65) has no camera module: every camera.control task fails with
// ERR_AUTOJS6_CAMERA_PACKAGED_APP_UNAVAILABLE (BunAutomationBridge answers the poll with the failure), which the Bun wire
// carries as HOST_UNAVAILABLE with the code in the message. isAvailable answers false there, as Rhino's placeholder does;
// the rest rejects.
const unavailable = (grant, code, message) => createHostClient({socket: '/camera.sock', fetch: async (url, init) => {
  const capability = url.split('/').at(-1);
  if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: [grant], limits: {}});
  if (JSON.parse(init.body).action === 'start') return Response.json({ok: true, capability, result: {value: {id: 'task'}}});
  return Response.json({ok: false, capability, error: {code, message}}, {status: 503});
}});

test('a packaged application answers host.camera.isAvailable false and rejects the other members', async () => {
  const host = await unavailable('camera.control', 'HOST_UNAVAILABLE', 'PACKAGED_APP_UNAVAILABLE: camera: only available in AutoJs6, not in packaged applications.');
  assert.equal(await host.camera.isAvailable(), false);
  for (const member of ['capabilities', 'list', 'requestPermission', 'capture', 'open'])
    await assert.rejects(host.camera[member](), error => error instanceof host.camera.CameraError && error.code === 'PACKAGED_APP_UNAVAILABLE'
      && error.message === 'camera: only available in AutoJs6, not in packaged applications.', member);
  // Other failures of isAvailable still reject.
  const other = await unavailable('camera.control', 'HOST_UNAVAILABLE', 'Execution is finishing');
  await assert.rejects(other.camera.isAvailable(), {code: 'HOST_UNAVAILABLE'});
});
