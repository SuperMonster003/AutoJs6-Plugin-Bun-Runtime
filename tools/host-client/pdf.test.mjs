import test from 'node:test';
import assert from 'node:assert/strict';
import {createHostClient, HOST_API_METHODS} from '../../app/src/main/assets/autojs6/host-client.mjs';

// host.pdf is the facade of Node's pdf module (tools/host-client/sync-pdf.mjs keeps them equal). Every call is an automation
// task of pdf.control (start, then poll for the result) on one client of the host's pdf route: start answers an operation id
// whose progress / resolve / reject / event come from poll. The host checks ocr.control for a text with ocr true or 'always'.
const NAMES = ['isAvailable', 'info', 'text', 'outline', 'search', 'render', 'renderToFile', 'images', 'extractImages', 'merge', 'split',
  'extract', 'delete', 'reorder', 'rotate', 'fromImages', 'fromText', 'fromHtml', 'encrypt', 'decrypt', 'open', 'view'];
function backend(grants) {
  const transports = new Map(), clients = new Map(), starts = [], cancels = [], held = new Map(); let next = 0;
  const send = (client, id, type, value) => clients.get(client)?.push({id, data: Buffer.from(JSON.stringify({type, value})).toString('base64'), last: true});
  function pdf(method, args) {
    if (method === 'open') { const id = 'client-' + ++next; clients.set(id, []); return {id}; }
    if (method === 'close') return clients.delete(args[0]);
    if (method === 'cancel') { cancels.push(args[1]); return true; }
    if (method === 'poll') {
      const queued = clients.get(args[0]), found = queued.filter(x => args[1].includes(x.id));
      clients.set(args[0], queued.filter(x => !found.includes(x)));
      return found;
    }
    assert.equal(method, 'start');
    const [client, name, input] = args, id = 'op-' + ++next;
    starts.push({name, input, id});
    if (name === 'isAvailable') send(client, id, 'resolve', true);
    else if (name === 'info') send(client, id, 'resolve', {pageCount: 2, encrypted: false, pages: [{width: 595, height: 842}]});
    else if (name === 'text' || name === 'document.text') {
      send(client, id, 'progress', {percent: 50, stage: 'text', current: 1, total: 2});
      send(client, id, 'resolve', {texts: ['a', 'b'], pages: [1, 2], sources: ['text', 'ocr']});
    } else if (name === 'render' || name === 'document.render') {
      const base64 = input.at(-1)?.encoding === 'base64';
      send(client, id, 'resolve', base64 ? {base64: 'iVBORw0K', width: 4, height: 6, format: 'png', sizeBytes: 6}
        : {path: '/sdcard/Scripts/.pdf-render/a-1.png', width: 4, height: 6, format: 'png', sizeBytes: 6});
    } else if (name === 'merge') {
      send(client, id, 'progress', {percent: 100, stage: 'merge'});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/merged.pdf', pageCount: 3});
    } else if (name === 'decrypt') send(client, id, 'reject', {code: 'WRONG_PASSWORD', message: 'the password is wrong'});
    else if (name === 'split') held.set(id, client);
    else if (name === 'open') send(client, id, 'resolve', {id: 'doc-1', path: '/sdcard/a.pdf', pageCount: 2});
    else if (name === 'document.info') send(client, id, 'resolve', {pageCount: 2});
    else if (name === 'view') {
      // A page event may come before the answer of view.
      send(client, id, 'event', {type: 'page', page: 1, pageCount: 2});
      send(client, id, 'resolve', {id: 'view-1', path: '/sdcard/a.pdf'});
      held.set('view', {client, id});
    } else if (name === 'view.goTo') {
      const view = held.get('view');
      send(view.client, view.id, 'event', {type: 'page', page: input[1], pageCount: 2});
      send(client, id, 'resolve', null);
    } else if (name === 'view.state') send(client, id, 'resolve', {page: 2, pageCount: 2, closed: false});
    else if (name === 'view.close') send(client, id, 'resolve', null);
    else send(client, id, 'resolve', null);
    return {id};
  }
  return {starts, cancels, clients, held, send, async fetch(url, init) {
    const capability = url.split('/').at(-1);
    if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: grants,
      limits: {maxRequestBytes: 65536, maxResultBytes: 262144, maxCallsPerExecution: 1024, maxConcurrentCalls: 4, callTimeoutMillis: 10000}});
    const denied = message => Response.json({ok: false, capability, error: {code: 'NOT_GRANTED', message}}, {status: 403});
    if (!grants.includes(capability)) return denied('Capability is not granted for this execution');
    assert.equal(capability, 'pdf.control');
    const request = JSON.parse(init.body);
    let value;
    if (request.action === 'poll') { value = {done: true, value: transports.get(request.id)}; transports.delete(request.id); }
    else {
      assert.equal(request.action, 'start'); assert.equal(request.timeoutMs, 10000); assert.equal(request.module, undefined);
      // BunAutomationBridge.checkPdf: OCR of a text also needs ocr.control.
      const [, name, input] = request.method === 'start' ? request.args : [];
      const options = name === 'text' ? input?.[1] : name === 'document.text' ? input?.[1] : undefined;
      if ((options?.ocr === true || options?.ocr === 'always') && !grants.includes('ocr.control'))
        return denied('Recognizing PDF pages with OCR requires the ocr.control grant');
      const id = 'transport-' + ++next; transports.set(id, pdf(request.method, request.args)); value = {id};
    }
    return Response.json({ok: true, capability, result: {value}});
  }};
}
const client = grants => { const fake = backend(grants); return createHostClient({socket: '/pdf.sock', fetch: fake.fetch}).then(host => ({host, fake})); };

test('host.pdf is the Node module over pdf.control, and a missing grant rejects with PdfError NOT_GRANTED', async () => {
  assert.deepEqual(HOST_API_METHODS['pdf.control'], ['open', 'start', 'poll', 'cancel', 'close']);
  const {host} = await client(['device.info']);
  assert.deepEqual(Object.keys(host.pdf), ['PdfError', ...NAMES.flatMap(name => [name, name + 'Async'])]);
  assert.equal(Object.keys(host.pdf).length, 45);
  assert(Object.isFrozen(host.pdf));
  await assert.rejects(host.pdf.isAvailable(), error => error instanceof host.pdf.PdfError && error.code === 'NOT_GRANTED'
    && error.capability === 'pdf.control' && String(error).startsWith('PdfError [NOT_GRANTED]: '));
});

test('reads, renders and merges with progress; rejections and wrong argument counts are PdfError', async () => {
  const {host, fake} = await client(['pdf.control']);
  assert.equal(await host.pdf.isAvailable(), true);
  assert.equal((await host.pdf.info('/sdcard/a.pdf')).pageCount, 2);
  const seen = [];
  assert.deepEqual(await host.pdf.textAsync('/sdcard/a.pdf', {pages: '1-2', onProgress: progress => seen.push(progress.percent)}),
    {texts: ['a', 'b'], pages: [1, 2], sources: ['text', 'ocr']});
  assert.deepEqual(seen, [50]);
  assert.deepEqual(await host.pdf.render('/sdcard/a.pdf', 1, {encoding: 'base64'}), {base64: 'iVBORw0K', width: 4, height: 6, format: 'png', sizeBytes: 6});
  assert.deepEqual(await host.pdf.render('/sdcard/a.pdf', 1), {path: '/sdcard/Scripts/.pdf-render/a-1.png', width: 4, height: 6, format: 'png', sizeBytes: 6});
  assert.deepEqual(await host.pdf.merge(['/sdcard/a.pdf', '/sdcard/b.pdf'], 'merged.pdf'), {path: '/sdcard/Scripts/merged.pdf', pageCount: 3});
  // The operation is Rhino's method name; functions stay in the facade and trailing undefined is dropped.
  assert.deepEqual(fake.starts.map(x => [x.name, x.input]), [
    ['isAvailable', []],
    ['info', ['/sdcard/a.pdf']],
    ['text', ['/sdcard/a.pdf', {pages: '1-2'}]],
    ['render', ['/sdcard/a.pdf', 1, {encoding: 'base64'}]],
    ['render', ['/sdcard/a.pdf', 1]],
    ['merge', [['/sdcard/a.pdf', '/sdcard/b.pdf'], 'merged.pdf']],
  ]);
  await assert.rejects(host.pdf.decrypt('/sdcard/a.pdf', 'x'), error => error instanceof host.pdf.PdfError && error.name === 'PdfError'
    && error.code === 'WRONG_PASSWORD' && String(error) === 'PdfError [WRONG_PASSWORD]: the password is wrong');
  await assert.rejects(host.pdf.info(), error => error.code === 'INVALID_ARGUMENT'
    && error.message === 'pdf.info only accepts a number of arguments in the range [1..2], got 0');
  await assert.rejects(host.pdf.text('/sdcard/a.pdf', {onProgress: 1}), error => error.code === 'INVALID_ARGUMENT');
  assert.equal(fake.clients.size, 1);
});

test('a text with OCR needs ocr.control as well; the host refusal is PdfError NOT_GRANTED of pdf.control', async () => {
  const {host, fake} = await client(['pdf.control']);
  await assert.rejects(host.pdf.text('/sdcard/a.pdf', {ocr: true}), error => error instanceof host.pdf.PdfError && error.code === 'NOT_GRANTED'
    && error.capability === 'pdf.control' && /ocr[.]control/.test(error.message));
  await assert.rejects(host.pdf.text('/sdcard/a.pdf', {ocr: 'always'}), error => error.code === 'NOT_GRANTED');
  assert.deepEqual((await host.pdf.text('/sdcard/a.pdf', {ocr: 'auto'})).sources, ['text', 'ocr']);
  const granted = await client(['pdf.control', 'ocr.control']);
  assert.deepEqual((await granted.host.pdf.text('/sdcard/a.pdf', {ocr: true})).texts, ['a', 'b']);
  assert.deepEqual(fake.starts.map(x => x.name), ['text']);
});

test('a running operation is cancelled through its Promise and the host operation', async () => {
  const {host, fake} = await client(['pdf.control']);
  const pending = host.pdf.split('/sdcard/a.pdf', 1);
  assert.equal(typeof pending.cancel, 'function');
  for (let n = 0; n < 100 && !fake.held.size; n++) await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(pending.cancel(), true);
  await assert.rejects(pending, error => error.code === 'CANCELLED');
  assert.equal(pending.cancel(), false);
  for (let n = 0; n < 100 && !fake.cancels.length; n++) await new Promise(resolve => setTimeout(resolve, 10));
  assert.deepEqual(fake.cancels, [...fake.held.keys()]);
});

test('options.signal (Q55 (B)): an abort is cancel(), an aborted signal rejects at once, the signal never reaches the host', async () => {
  const {host, fake} = await client(['pdf.control']);
  await assert.rejects(host.pdf.info('/sdcard/a.pdf', {signal: AbortSignal.abort('early')}), error => error instanceof host.pdf.PdfError
    && error.code === 'CANCELLED' && error.cause === 'early');
  await assert.rejects(host.pdf.info('/sdcard/a.pdf', {signal: {aborted: false}}), error => error.code === 'INVALID_ARGUMENT');
  assert.deepEqual(fake.starts, []);
  const controller = new AbortController();
  const pending = host.pdf.split('/sdcard/a.pdf', 1, {signal: controller.signal});
  for (let n = 0; n < 100 && !fake.held.size; n++) await new Promise(resolve => setTimeout(resolve, 10));
  controller.abort('user');
  await assert.rejects(pending, error => error.code === 'CANCELLED' && error.cause === 'user');
  assert.equal(pending.cancel(), false);
  for (let n = 0; n < 100 && !fake.cancels.length; n++) await new Promise(resolve => setTimeout(resolve, 10));
  assert.deepEqual(fake.cancels, [...fake.held.keys()]);
  await assert.rejects(host.pdf.split('/sdcard/a.pdf', 1, {signal: AbortSignal.timeout(30)}), error => error.code === 'CANCELLED'
    && error.cause?.name === 'TimeoutError');
  assert.deepEqual(await host.pdf.merge(['/sdcard/a.pdf', '/sdcard/b.pdf'], 'merged.pdf', {signal: new AbortController().signal}),
    {path: '/sdcard/Scripts/merged.pdf', pageCount: 3});
  await host.pdf.fromHtml('<p>x</p>', 'x.pdf', {javaScript: false, signal: null});
  assert.deepEqual(fake.starts.filter(x => x.name !== 'split').map(x => [x.name, x.input]), [
    ['merge', [['/sdcard/a.pdf', '/sdcard/b.pdf'], 'merged.pdf', {}]],
    ['fromHtml', ['<p>x</p>', 'x.pdf', {javaScript: false}]],
  ]);
});

test('options.timeoutMs (Q93 (C)) is AbortSignal.timeout beside signal and stays in the client; merge displayNames (Q81 (B)) reach the host', async () => {
  const {host, fake} = await client(['pdf.control']);
  for (const bad of [0, -1, Number.NaN, Number.POSITIVE_INFINITY, 2147483648, '10']) {
    await assert.rejects(host.pdf.info('/sdcard/a.pdf', {timeoutMs: bad}), error => error.code === 'INVALID_ARGUMENT');
  }
  assert.deepEqual(fake.starts, []);
  let timedOut, viaSignal;
  await assert.rejects(host.pdf.split('/sdcard/a.pdf', 1, {timeoutMs: 30}), error => (timedOut = error).code === 'CANCELLED');
  await assert.rejects(host.pdf.split('/sdcard/a.pdf', 1, {signal: AbortSignal.timeout(30)}), error => (viaSignal = error).code === 'CANCELLED');
  const shape = error => [error.message, error.cause instanceof DOMException, error.cause.name, error.cause.message];
  assert.deepEqual(shape(timedOut), shape(viaSignal));
  assert.equal(timedOut.cause.name, 'TimeoutError');
  for (let n = 0; n < 100 && fake.cancels.length < 2; n++) await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(fake.cancels.length, 2);
  // An abort first wins over a long timeout, which never fires afterwards.
  const controller = new AbortController();
  const aborted = host.pdf.split('/sdcard/a.pdf', 1, {signal: controller.signal, timeoutMs: 60000});
  for (let n = 0; n < 100 && fake.starts.length < 3; n++) await new Promise(resolve => setTimeout(resolve, 10));
  controller.abort('user');
  await assert.rejects(aborted, error => error.code === 'CANCELLED' && error.cause === 'user');
  assert.deepEqual(await host.pdf.merge(['/sdcard/a.pdf', '/sdcard/b.pdf'], 'merged.pdf', {timeoutMs: 60000, displayNames: ['Cover', null]}),
    {path: '/sdcard/Scripts/merged.pdf', pageCount: 3});
  assert.deepEqual(fake.starts.map(x => [x.name, x.input]), [
    ['split', ['/sdcard/a.pdf', 1, {}]], ['split', ['/sdcard/a.pdf', 1, {}]], ['split', ['/sdcard/a.pdf', 1, {}]],
    ['merge', [['/sdcard/a.pdf', '/sdcard/b.pdf'], 'merged.pdf', {displayNames: ['Cover', null]}]],
  ]);
});

test('a document is frozen, its close is idempotent and calls after it are SESSION_CLOSED', async () => {
  const {host, fake} = await client(['pdf.control']);
  const doc = await host.pdf.open('/sdcard/a.pdf');
  assert(Object.isFrozen(doc));
  assert.deepEqual([doc.path, doc.pageCount, doc.isClosed], ['/sdcard/a.pdf', 2, false]);
  assert.equal((await doc.info()).pageCount, 2);
  assert.deepEqual((await doc.textAsync({pages: '1'})).pages, [1, 2]);
  assert.equal((await doc.render(1, {encoding: 'base64'})).base64, 'iVBORw0K');
  const closing = doc.close();
  assert.equal(doc.close(), closing);
  assert.equal(await closing, undefined);
  assert.equal(doc.isClosed, true);
  await assert.rejects(doc.info(), error => error.code === 'SESSION_CLOSED');
  assert.deepEqual(fake.starts.map(x => [x.name, x.input[0]]), [['open', '/sdcard/a.pdf'], ['document.info', 'doc-1'],
    ['document.text', 'doc-1'], ['document.render', 'doc-1'], ['document.close', 'doc-1']]);
  assert.equal(String(doc), 'PdfDocument { path: /sdcard/a.pdf, closed }');
});

test('a viewer replays early page events, follows goTo and closes with the overflow reason of the host', async () => {
  const {host, fake} = await client(['pdf.control']);
  const session = await host.pdf.view('/sdcard/a.pdf', {page: 1});
  assert(Object.isFrozen(session));
  const pages = [];
  session.on('page', event => pages.push(event.page));
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(await session.goTo(2), session);
  for (let n = 0; n < 100 && pages.length < 2; n++) await new Promise(resolve => setTimeout(resolve, 10));
  assert.deepEqual(pages, [1, 2]);
  assert.deepEqual([session.page, session.pageCount], [2, 2]);
  assert.deepEqual(await session.state(), {page: 2, pageCount: 2, closed: false});
  const closed = new Promise(resolve => session.once('close', resolve));
  const view = fake.held.get('view');
  fake.send(view.client, view.id, 'event', {type: 'close', reason: 'overflow'});
  assert.deepEqual(await closed, {reason: 'overflow'});
  assert.deepEqual([session.isClosed, session.reason], [true, 'overflow']);
  await assert.rejects(session.goTo(1), error => error.code === 'SESSION_CLOSED');
  assert.equal(await session.close(), session);
  assert.deepEqual(fake.starts.map(x => x.name), ['view', 'view.goTo', 'view.state']);
  assert.deepEqual(fake.starts[0].input, ['/sdcard/a.pdf', {page: 1}]);
});
