import test from 'node:test';
import assert from 'node:assert/strict';
import {createHostClient, HOST_API_METHODS} from '../../app/src/main/assets/autojs6/host-client.mjs';

// host.pdf is the facade of Node's pdf module (tools/host-client/sync-pdf.mjs keeps them equal). Every call is an automation
// task of pdf.control (start, then poll for the result) on one client of the host's pdf route: start answers an operation id
// whose progress / resolve / reject / event come from poll. The host checks ocr.control for a text with ocr true or 'always'
// and for makeSearchable (BunAutomationBridge.checkPdf over RuntimePdfBridge.capabilities, 3-Paper PDF P6.10).
const VERSION_2 = ['forms', 'fillForm', 'watermark', 'stamp', 'addTextLayer', 'compress', 'setInfo', 'setOutline', 'makeSearchable'];
const NAMES = ['isAvailable', 'info', 'text', 'outline', 'search', 'render', 'renderToFile', 'images', 'extractImages', 'merge', 'split',
  'extract', 'delete', 'reorder', 'rotate', 'fromImages', 'fromText', 'fromHtml', 'encrypt', 'decrypt', ...VERSION_2, 'open', 'view'];
const FIELD = {name: 'signal', type: 'text', value: 'on', defaultValue: null, label: null, readOnly: false, required: false, page: 1,
  rect: [10, 20, 110, 40], widgets: [{page: 1, rect: [10, 20, 110, 40]}], multiline: false, password: false, maxLength: null};
function backend(grants, uploadOffer = undefined) {
  const transports = new Map(), clients = new Map(), starts = [], cancels = [], held = new Map(), answers = {}, urls = []; let next = 0;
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
    else if (name === 'forms' || name === 'document.forms') send(client, id, 'resolve', [FIELD]);
    // The host answers outline as { items, truncated } (RuntimePdfBridge.plain, Q280).
    else if (name === 'outline' || name === 'document.outline') send(client, id, 'resolve', answers.outline);
    else if (name === 'compress') {
      send(client, id, 'progress', {percent: 90, stage: 'verifying', current: 1, total: 1});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/c.pdf', pageCount: 3, sizeBytes: 900, warnings: [], sourceBytes: 4000,
        images: {total: 5, recompressed: 3, skipped: 2}, objectStreams: true});
    } else if (name === 'makeSearchable' || name === 'document.makeSearchable') {
      send(client, id, 'progress', {percent: 50, stage: 'ocr', current: 1, total: 2});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/s.pdf', pageCount: 2, sizeBytes: 1, warnings: [], ocrPages: 2, layerPages: 2, skippedPages: 0, lines: 7});
    // A written file with the code of each warning beside it (AutoJs6 PdfScriptValues, 3-Paper PDF Q264 (b) / Q302).
    } else if (name === 'encrypt' || name === 'document.save') send(client, id, 'resolve', answers[name]);
    else if (name === 'watermark') {
      // A plugin that negotiated contract version 1 (the host's PdfPeer.requireSupported).
      send(client, id, 'reject', {code: 'UNSUPPORTED', message: 'Requires 3-Paper PDF 1.1.0 or later (the plugin negotiated contract version 1)'});
    } else send(client, id, 'resolve', null);
    return {id};
  }
  return {starts, cancels, clients, held, send, answers, urls, async fetch(url, init) {
    const capability = url.split('/').at(-1);
    urls.push(url);
    if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: grants,
      limits: {maxRequestBytes: 65536, maxResultBytes: 262144, maxCallsPerExecution: 1024, maxConcurrentCalls: 4, callTimeoutMillis: 10000},
      ...(uploadOffer === undefined ? {} : {uploadOffer})});
    const denied = message => Response.json({ok: false, capability, error: {code: 'NOT_GRANTED', message}}, {status: 403});
    if (!grants.includes(capability)) return denied('Capability is not granted for this execution');
    assert.equal(capability, 'pdf.control');
    const request = JSON.parse(init.body);
    let value;
    if (request.action === 'poll') { value = {done: true, value: transports.get(request.id)}; transports.delete(request.id); }
    else {
      assert.equal(request.action, 'start'); assert.equal(request.timeoutMs, 10000); assert.equal(request.module, undefined);
      // BunAutomationBridge.checkPdf: OCR of a text and makeSearchable also need ocr.control.
      const [, name, input] = request.method === 'start' ? request.args : [];
      const options = name === 'text' ? input?.[1] : name === 'document.text' ? input?.[1] : undefined;
      const searchable = name === 'makeSearchable' || name === 'document.makeSearchable';
      if ((searchable || options?.ocr === true || options?.ocr === 'always') && !grants.includes('ocr.control'))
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
  assert.equal(Object.keys(host.pdf).length, 63);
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

test('outline resolves the outline array with a hidden read-only truncated (Q270 (b), Q280), module and document', async () => {
  const {host, fake} = await client(['pdf.control']);
  const items = [{title: 'One', page: 1, level: 0, children: [{title: 'One.A', page: null, level: 1, children: []}]},
    {title: 'Two', page: 9, level: 0, children: []}];
  fake.answers.outline = {items, truncated: true};
  const cut = await host.pdf.outline('/sdcard/a.pdf');
  assert(Array.isArray(cut));
  assert.deepEqual(cut, items);
  assert.equal(cut.truncated, true);
  assert.deepEqual(Object.getOwnPropertyDescriptor(cut, 'truncated'), {value: true, writable: false, enumerable: false, configurable: true});
  assert.deepEqual(Object.keys(cut), ['0', '1']);
  assert.equal(JSON.stringify(cut), JSON.stringify(items));
  assert.equal(cut.concat([]).truncated, undefined);
  fake.answers.outline = {items, truncated: false};
  const whole = await host.pdf.outlineAsync('/sdcard/a.pdf');
  assert.deepEqual(whole, items);
  assert.equal(whole.truncated, false);
  const doc = await host.pdf.open('/sdcard/a.pdf');
  fake.answers.outline = {items: [], truncated: false};
  const none = await doc.outline();
  assert.deepEqual(none, []);
  assert.equal(none.truncated, false);
  fake.answers.outline = {items, truncated: true};
  assert.equal((await doc.outlineAsync()).truncated, true);
  assert.deepEqual(fake.starts.filter(x => x.name.endsWith('outline')).map(x => x.name), ['outline', 'outline', 'document.outline', 'document.outline']);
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

test('contract version 2 (3-Paper PDF 1.1.0, P6.10): the nine methods under pdf.control, makeSearchable also needs ocr.control, fillForm values stay fields', async () => {
  const {host, fake} = await client(['pdf.control']);
  assert.deepEqual(await host.pdf.forms('/sdcard/a.pdf', {password: 'p'}), [FIELD]);
  // The values of fillForm name form fields: signal and timeoutMs there are sent as fields, not taken as the call's options.
  const values = {signal: 'on', timeoutMs: '30', age: 30, agree: true};
  await host.pdf.fillForm('/sdcard/a.pdf', 'b.pdf', values, {flatten: true, signal: new AbortController().signal});
  await host.pdf.fillFormAsync('/sdcard/a.pdf', values);
  const seen = [];
  const compressed = await host.pdf.compress('/sdcard/a.pdf', {preset: 'low', onProgress: progress => seen.push(progress.stage)});
  assert.deepEqual([compressed.sourceBytes, compressed.images, compressed.objectStreams], [4000, {total: 5, recompressed: 3, skipped: 2}, true]);
  await host.pdf.stamp('/sdcard/a.pdf', 'b.pdf', {pageNumbers: {format: '{page}', start: 5}});
  await host.pdf.setOutline('/sdcard/a.pdf', [{title: 'One', page: 1, children: []}]);
  await host.pdf.setInfo('/sdcard/a.pdf', {title: 'T', author: null});
  await host.pdf.addTextLayer('/sdcard/a.pdf', 'b.pdf', [], {force: true});
  await assert.rejects(host.pdf.makeSearchable('/sdcard/a.pdf', 's.pdf'), error => error instanceof host.pdf.PdfError && error.code === 'NOT_GRANTED'
    && error.capability === 'pdf.control' && /ocr[.]control/.test(error.message));
  await assert.rejects(host.pdf.watermark('/sdcard/a.pdf', {text: 'W'}), error => error instanceof host.pdf.PdfError && error.code === 'UNSUPPORTED'
    && error.message.startsWith('Requires 3-Paper PDF 1.1.0 or later'));
  const doc = await host.pdf.open('/sdcard/a.pdf');
  assert.deepEqual(await doc.formsAsync(), [FIELD]);
  await doc.fillForm(values);
  await assert.rejects(doc.makeSearchable('d.pdf'), error => error.code === 'NOT_GRANTED');
  assert.deepEqual(fake.starts.map(x => [x.name, x.input]), [
    ['forms', ['/sdcard/a.pdf', {password: 'p'}]],
    ['fillForm', ['/sdcard/a.pdf', 'b.pdf', values, {flatten: true}]],
    ['fillForm', ['/sdcard/a.pdf', values]],
    ['compress', ['/sdcard/a.pdf', {preset: 'low'}]],
    ['stamp', ['/sdcard/a.pdf', 'b.pdf', {pageNumbers: {format: '{page}', start: 5}}]],
    ['setOutline', ['/sdcard/a.pdf', [{title: 'One', page: 1, children: []}]]],
    ['setInfo', ['/sdcard/a.pdf', {title: 'T', author: null}]],
    ['addTextLayer', ['/sdcard/a.pdf', 'b.pdf', [], {force: true}]],
    ['watermark', ['/sdcard/a.pdf', {text: 'W'}]],
    ['open', ['/sdcard/a.pdf']],
    ['document.forms', ['doc-1']],
    ['document.fillForm', ['doc-1', values]],
  ]);
  assert.deepEqual(seen, ['verifying']);
  await doc.close();

  const granted = await client(['pdf.control', 'ocr.control']);
  const searchable = await granted.host.pdf.makeSearchable('/sdcard/a.pdf', 's.pdf', {ocrDpi: 200, onProgress: progress => seen.push(progress.stage)});
  assert.deepEqual([searchable.ocrPages, searchable.layerPages, searchable.skippedPages, searchable.lines], [2, 2, 0, 7]);
  assert.deepEqual(seen, ['verifying', 'ocr']);
  const opened = await granted.host.pdf.open('/sdcard/a.pdf');
  assert.equal((await opened.makeSearchable('d.pdf', {force: true})).ocrPages, 2);
  assert.deepEqual(granted.fake.starts.map(x => [x.name, x.input]), [['makeSearchable', ['/sdcard/a.pdf', 's.pdf', {ocrDpi: 200}]],
    ['open', ['/sdcard/a.pdf']], ['document.makeSearchable', ['doc-1', 'd.pdf', {force: true}]]]);
  await opened.close();
});

test('write results carry the warningCodes of the host beside the warnings (Q264 (b), Q302); an older answer passes as it is', async () => {
  const {host, fake} = await client(['pdf.control']);
  fake.answers.encrypt = {path: '/sdcard/Scripts/e.pdf', pageCount: 2, sizeBytes: 10, warnings: ['random owner password', 'newer'],
    warningCodes: ['OWNER_PASSWORD_RANDOM', null]};
  const encrypted = await host.pdf.encrypt('/sdcard/a.pdf', {userPassword: 'u'});
  assert.deepEqual(Object.keys(encrypted), ['path', 'pageCount', 'sizeBytes', 'warnings', 'warningCodes']);
  assert.deepEqual([encrypted.warnings, encrypted.warningCodes], [['random owner password', 'newer'], ['OWNER_PASSWORD_RANDOM', null]]);
  assert.deepEqual(JSON.parse(JSON.stringify(encrypted)).warningCodes, ['OWNER_PASSWORD_RANDOM', null]);
  // A code the documentation does not list (a later plugin) reaches the script as well.
  fake.answers['document.save'] = {path: '/sdcard/Scripts/b.pdf', pageCount: 2, sizeBytes: 9, warnings: ['outline'], warningCodes: ['FUTURE_CODE']};
  const doc = await host.pdf.open('/sdcard/a.pdf');
  assert.deepEqual((await doc.save('b.pdf')).warningCodes, ['FUTURE_CODE']);
  await doc.close();
  // compress of this backend answers as a host before Q264 (b) does: no warningCodes, and the client adds none.
  const older = await host.pdf.compress('/sdcard/a.pdf');
  assert.deepEqual(older.warnings, []);
  assert.equal(Object.hasOwn(older, 'warningCodes'), false);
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

test('start calls above the inline ceiling the host offers travel through the argument file channel (3-Paper PDF Q320 (c))', async () => {
  const offer = {maxBytes: 4096 + 16384, operations: {'pdf.control': {start: {inlineMaxBytes: 1024, maxBytes: 4096}}}};
  const outline = count => Array.from({length: count}, (_, n) => ({title: 'Chapter ' + n, page: 1, children: []}));
  const argsBytes = (fake, index) => Buffer.byteLength(JSON.stringify(['client-1', 'setOutline', fake.starts[index].input]));
  const fake = backend(['pdf.control'], JSON.stringify(offer));
  const host = await createHostClient({socket: '/pdf.sock', fetch: fake.fetch});
  const starts = () => fake.urls.filter((_, n) => n > 0 && !fake.urls[n].endsWith('/info'));
  // Within the ceiling the call stays inline; above it only the start goes to upload/, its polls stay inline.
  await host.pdf.setOutline('/sdcard/a.pdf', outline(2));
  await host.pdf.setOutline('/sdcard/a.pdf', outline(40));
  assert(argsBytes(fake, 0) <= 1024 && argsBytes(fake, 1) > 1024 && argsBytes(fake, 1) <= 4096);
  const uploaded = starts().filter(url => url.includes('/upload/'));
  assert.deepEqual(uploaded, ['http://autojs6/v1/upload/pdf.control']);
  assert.deepEqual(fake.starts[1].input[1], outline(40));
  // Above the channel's own limit the call fails before transport, naming the limit.
  const before = fake.urls.length;
  await assert.rejects(host.pdf.setOutline('/sdcard/a.pdf', outline(400)), error => error.code === 'PAYLOAD_TOO_LARGE'
    && /are \d+ bytes, above the 4096-byte limit of the argument file channel/.test(error.message) && error.capability === 'pdf.control');
  assert.equal(fake.urls.length, before);
  // Without an offer, with a malformed one and for methods the offer does not list, every call stays inline.
  for (const variant of [undefined, '{not json', JSON.stringify({operations: {'pdf.control': {start: {inlineMaxBytes: 10, maxBytes: 5}}}}),
    JSON.stringify({operations: {'xlsx.control': {start: {inlineMaxBytes: 10, maxBytes: 4096}}}})]) {
    const other = backend(['pdf.control'], variant);
    const inline = await createHostClient({socket: '/pdf.sock', fetch: other.fetch});
    await inline.pdf.setOutline('/sdcard/a.pdf', outline(40));
    assert(!other.urls.some(url => url.includes('/upload/')), String(variant));
  }
});
