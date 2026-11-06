import test from 'node:test';
import assert from 'node:assert/strict';
import {createHostClient, HOST_API_METHODS} from '../../app/src/main/assets/autojs6/host-client.mjs';

function backend(granted = true) {
  const jobs = new Map(), events = [], calls = []; let sequence = 0, closed = false;
  return {calls, get closed() { return closed; }, async fetch(url, init) {
    const capability = url.split('/').at(-1);
    if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: granted ? ['speech.control'] : [],
      limits: {maxRequestBytes: 65536, maxResultBytes: 262144, maxCallsPerExecution: 1024, maxConcurrentCalls: 4, callTimeoutMillis: 10000}});
    assert.equal(capability, 'speech.control'); const request = JSON.parse(init.body); calls.push(request);
    let value;
    if (request.action === 'poll') { value = {done: true, value: jobs.get(request.id)}; jobs.delete(request.id); }
    else {
      assert.equal(request.action, 'start');
      let result;
      if (request.method === 'open') result = {id: 'client'};
      else if (request.method === 'close') { closed = true; result = true; }
      else if (request.method === 'poll') result = events.splice(0);
      else if (request.method === 'start') {
        const id = 'speech-' + ++sequence, name = request.args[1];
        const payload = name === 'models.install' ? {type: 'reject', value: {code: 'MODEL_LICENSE_NOT_ACCEPTED', message: 'license required'}} :
          {type: 'resolve', value: [{id: 'asr.test', installed: true}]};
        events.push({id, data: Buffer.from(JSON.stringify(payload)).toString('base64'), last: true}); result = {id, kind: 'operation'};
      } else throw Error(request.method);
      const id = 'transport-' + ++sequence; jobs.set(id, result); value = {id};
    }
    return Response.json({ok: true, capability, result: {value}});
  }};
}
test('Bun speech negotiates its independent grant and uses the asynchronous model routes', async () => {
  const fake = backend(), host = await createHostClient({socket: '/speech.sock', fetch: fake.fetch});
  assert(HOST_API_METHODS['speech.control'].includes('uploadChunk'));
  assert.deepEqual(await host.speech.models.list({installed: true}), [{id: 'asr.test', installed: true}]);
  await assert.rejects(host.speech.models.install('licensed', {acceptLicense: false}), error =>
    error instanceof host.speech.SpeechError && error.code === 'MODEL_LICENSE_NOT_ACCEPTED');
  await host.speech.close(); assert(fake.closed);
  assert(fake.calls.every(x => x.action === 'poll' || x.timeoutMs <= 10000));
});
test('Bun speech is unavailable without its grant even when no microphone is requested', async () => {
  const fake = backend(false), host = await createHostClient({socket: '/speech.sock', fetch: fake.fetch});
  await assert.rejects(host.speech.models.list(), {code: 'NOT_GRANTED'}); assert.equal(fake.calls.length, 0);
});

// Speech contract version 3 (3-Macaw Speech Q153 (c)): the transport stays open / start / poll / cancel / close.
function contractBackend(legacy = false) {
  const jobs = new Map(), events = [], calls = [], started = []; let sequence = 0;
  const push = (id, type, value) => events.push({id, data: Buffer.from(JSON.stringify({type, value})).toString('base64'), last: true});
  return {calls, started, events, push, async fetch(url, init) {
    const capability = url.split('/').at(-1);
    if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: ['speech.control'],
      limits: {maxRequestBytes: 65536, maxResultBytes: 262144, maxCallsPerExecution: 1024, maxConcurrentCalls: 4, callTimeoutMillis: 10000}});
    const request = JSON.parse(init.body); calls.push(request);
    let value;
    if (request.action === 'poll') {
      value = jobs.get(request.id); jobs.delete(request.id);
      // The host answers a failed speech job with the failure itself, as BunAutomationBridge does.
      if (value.error) return Response.json({ok: false, capability, error: value.error});
    } else {
      let result, error;
      if (request.method === 'open') result = {id: 'client'};
      else if (request.method === 'close') result = true;
      else if (request.method === 'poll') result = events.splice(0);
      else if (request.method === 'cancel') { push(request.args[1], 'end', {reason: 'cancelled'}); result = true; }
      else if (request.method === 'start') {
        const id = 'speech-' + ++sequence, [, name, args] = request.args; started.push({id, name, args});
        if (legacy) error = {code: 'ERR_AUTOJS6_SPEECH_INVALID_OPTIONS', message: 'invalid options: Unknown speech operation: ' + name};
        else if (name === 'resident.watch') { push(id, 'ready', null); result = {id, kind: 'resident'}; }
        else {
          const answers = {prepare: {leaseId: 'lease-1', modelId: 'asr', loadMillis: 5}, release: args[0] === null ? 1 : true, 'resident.enabled': true};
          push(id, 'resolve', name in answers ? answers[name] : args); result = {id, kind: 'operation'};
        }
      } else throw Error(request.method);
      const id = 'transport-' + ++sequence; jobs.set(id, error ? {error} : {done: true, value: result}); value = {id};
    }
    return Response.json({ok: true, capability, result: {value}});
  }};
}
test('Bun speech offers prepare, release and the resident wake words of contract version 3', async () => {
  const fake = contractBackend(), host = await createHostClient({socket: '/speech.sock', fetch: fake.fetch}), speech = host.speech;
  assert.deepEqual(await speech.prepare({kind: 'asr'}), {leaseId: 'lease-1', modelId: 'asr', loadMillis: 5});
  assert.equal(await speech.release('lease-1'), true); assert.equal(await speech.release(), 1);
  assert.deepEqual(await speech.resident.set(['hello']), [['hello']]);
  assert.equal(await speech.resident.enabled, true);
  const hits = [], listener = hit => hits.push(hit.keyword);
  await speech.resident.on('hit', listener);
  const watch = fake.started.find(x => x.name === 'resident.watch');
  fake.push(watch.id, 'hit', {keyword: 'hello', action: 'open', timeMillis: 1});
  for (let n = 0; n < 200 && !hits.length; n++) await new Promise(resolve => setTimeout(resolve, 5));
  assert.deepEqual(hits, ['hello']);
  await speech.resident.off('hit', listener);
  assert(fake.calls.some(x => x.method === 'cancel' && x.args[1] === watch.id), 'the last listener ends the watch');
  assert.deepEqual(fake.started.map(x => x.name), ['prepare', 'release', 'release', 'resident.set', 'resident.enabled', 'resident.watch']);
  await speech.close();
});
test('Bun speech answers FEATURE_UNAVAILABLE on hosts before speech contract version 3', async () => {
  const fake = contractBackend(true), host = await createHostClient({socket: '/speech.sock', fetch: fake.fetch}), speech = host.speech;
  await assert.rejects(speech.prepare(), error => error instanceof speech.SpeechError && error.code === 'FEATURE_UNAVAILABLE');
  await assert.rejects(speech.resident.on('hit', () => {}), {code: 'FEATURE_UNAVAILABLE'});
  assert.equal(await speech.resident.enabled, false);
  await speech.close();
});
