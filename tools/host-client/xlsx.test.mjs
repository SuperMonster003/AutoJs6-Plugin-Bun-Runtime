import test from 'node:test';
import assert from 'node:assert/strict';
import {createHostClient, HOST_API_METHODS} from '../../app/src/main/assets/autojs6/host-client.mjs';

// host.xlsx is the facade of Node's xlsx module (tools/host-client/sync-xlsx.mjs keeps them equal). Every call is an automation
// task of xlsx.control (start, then poll for the result) on one client of the host's xlsx route: start answers an operation id
// whose progress / rows / resolve / reject / event come from poll. xlsx.control answers every operation (3-Tally Sheet Q23 (a)).
const MODULE = ['info', 'sheetNames', 'read', 'readAll', 'write', 'writeAll', 'append', 'convert', 'toCsv', 'merge', 'split', 'dedupe',
  'recalc', 'encrypt', 'decrypt', 'sniff', 'open', 'create', 'createWriter', 'view', 'fill', 'renderImage'];
// The image handle of a render without an output (3-Tally Sheet P11.2, D355). zh-CN: 不给输出的转图片回答的图片句柄.
const HANDLE = {id: 'image-1', __autojs6ImageHandle: 'image-1', channels: 4, width: 120, height: 40};
const CHART = {index: 1, name: 'Chart 1'};
function backend(grants) {
  const transports = new Map(), clients = new Map(), starts = [], cancels = [], held = new Map(), stages = [], staged = new Map(); let next = 0, views = 0;
  // `failures`: {name, error} rejections the next start of that operation answers. zh-CN: 该操作下一次 start 回答的拒绝.
  const failures = [];
  // `holding`: names whose next start waits for the test; a cancel of one lands in `cancelled` ({client, id}), whose answer
  // the test sends, as the host's reportsCancel (Q104 (b)). zh-CN: 下一次 start 等待用例作答的操作名; 其取消记入 `cancelled`, 由用例作答.
  const holding = [], waiting = new Map(), cancelled = [];
  const send = (client, id, type, value) => clients.get(client)?.push({id, data: Buffer.from(JSON.stringify({type, value})).toString('base64'), last: true});
  function xlsx(method, args) {
    if (method === 'open') { const id = 'client-' + ++next; clients.set(id, []); return {id}; }
    if (method === 'close') return clients.delete(args[0]);
    if (method === 'cancel') { cancels.push(args[1]); if (waiting.has(args[1])) cancelled.push(waiting.get(args[1])); return true; }
    if (method === 'stage') {
      // The host's RuntimeOperationClients.stage: pieces join by bytes, start takes the upload once (Q41 (a)).
      const upload = args[1] ?? 'upload-' + ++next;
      assert(args[1] === null || staged.has(upload), 'unknown upload');
      stages.push(args);
      staged.set(upload, Buffer.concat([staged.get(upload) ?? Buffer.alloc(0), Buffer.from(args[2], 'base64')]));
      return {id: upload};
    }
    if (method === 'poll') {
      const queued = clients.get(args[0]), found = queued.filter(x => args[1].includes(x.id));
      clients.set(args[0], queued.filter(x => !found.includes(x)));
      return found;
    }
    assert.equal(method, 'start');
    const [client, name] = args, id = 'op-' + ++next;
    let input = args[2];
    if (typeof input === 'string') {
      assert(staged.has(input), 'unknown upload');
      const bytes = staged.get(input); staged.delete(input);
      input = JSON.parse(bytes.toString('utf8'));
    }
    starts.push({name, input, id, client, upload: typeof args[2] === 'string' ? args[2] : null});
    if (holding[0] === name) { holding.shift(); waiting.set(id, {client, id}); return {id}; }
    const failure = failures.findIndex(x => x.name === name);
    if (failure >= 0) send(client, id, 'reject', failures.splice(failure, 1)[0].error);
    else if (name === 'isAvailable') send(client, id, 'resolve', true);
    else if (name === 'read') send(client, id, 'resolve', [['when', 'n'], [{$d: 86400000}, 1]]);
    else if (name === 'write') {
      send(client, id, 'progress', {percent: 100, stage: 'write'});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/o.xlsx', rows: 2, sizeBytes: 9});
    } else if (name === 'decrypt') send(client, id, 'reject', {code: 'ERR_AUTOJS6_XLSX_WRONG_PASSWORD', message: 'the password is wrong'});
    else if (name === 'split') held.set('split', id);
    else if (name === 'open') send(client, id, 'resolve', {id: 'book-1', type: 'Workbook', format: 'xlsx', mode: 'edit'});
    else if (name === 'workbook.sheet') send(client, id, 'resolve', {id: 'sheet-1', type: 'Sheet', name: input[1], workbook: input[0]});
    else if (name === 'sheet.properties') send(client, id, 'resolve', {name: 'S', index: 1, rows: 3, cols: 2, dimension: 'A1:B3'});
    else if (name === 'sheet.read') send(client, id, 'resolve', [[1, 2]]);
    else if (name === 'sheet.eachRow') {
      for (let i = 0; i < 3; i++) send(client, id, 'rows', {rows: [[i], [{$d: i}]], startRow: i * 2 + 1});
      send(client, id, 'resolve', null);
    } else if (name === 'fill') {
      send(client, id, 'progress', {percent: 100, stage: 'fill'});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/o.xlsx', format: 'xlsx', sheets: [{name: 'S', rows: 3, cols: 2}], sizeBytes: 9, warnings: []});
    } else if (name === 'renderImage' || name === 'sheet.renderImage') {
      // The module takes (source, output?, options?), a Sheet (output?, options?) after its id: a string second is an output.
      send(client, id, 'progress', {percent: 100, stage: 'render'});
      send(client, id, 'resolve', typeof input[1] === 'string'
        ? {path: input[1], format: 'png', range: 'A1:B3', width: 120, height: 40, sizeBytes: 7, warnings: []} : {...HANDLE});
    } else if (name === 'sheet.addChart' || name === 'sheet.updateChart' || name === 'writer.addChart') send(client, id, 'resolve', CHART);
    else if (name === 'sheet.charts') send(client, id, 'resolve', [{...CHART, type: 'column', threeD: false, title: null, anchor: 'D2:K16',
      categories: null, series: [{name: null, values: 'S!$B$2:$B$4', x: null, size: null}], supported: true}]);
    else if (name === 'createWriter') send(client, id, 'resolve', {id: 'writer-1', type: 'Writer', format: 'csv'});
    else if (name === 'writer.close') {
      send(client, id, 'progress', {percent: 100, stage: 'close'});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/o.csv', rows: 3, sizeBytes: 6});
    } else if (name === 'view') {
      // A select event may come before the answer of view.
      send(client, id, 'event', {type: 'select', sheet: 'S', row: 1, col: 2, values: ['a']});
      send(client, id, 'resolve', {id: 'view-' + ++views, type: 'SheetViewSession'});
      held.set('view', {client, id});
    } else if (name === 'view.close') {
      const view = held.get('view');
      send(view.client, view.id, 'event', {type: 'close', reason: 'finished'});
      send(client, id, 'resolve', null);
    } else send(client, id, 'resolve', null);
    return {id};
  }
  return {starts, cancels, clients, stages, staged, send, failures, holding, cancelled, async fetch(url, init) {
    const capability = url.split('/').at(-1);
    if (capability === 'info') return Response.json({ok: true, bridgeVersion: 1, capabilities: grants,
      limits: {maxRequestBytes: 65536, maxResultBytes: 262144, maxCallsPerExecution: 1024, maxConcurrentCalls: 4, callTimeoutMillis: 10000}});
    if (!grants.includes(capability))
      return Response.json({ok: false, capability, error: {code: 'NOT_GRANTED', message: 'Capability is not granted for this execution'}}, {status: 403});
    assert.equal(capability, 'xlsx.control');
    const request = JSON.parse(init.body);
    let value;
    if (request.action === 'poll') { value = {done: true, value: transports.get(request.id)}; transports.delete(request.id); }
    else {
      assert.equal(request.action, 'start'); assert.equal(request.timeoutMs, 10000); assert.equal(request.module, undefined);
      assert(Buffer.byteLength(init.body) <= 65536, 'a request stays within the 64 KiB contract');
      const id = 'transport-' + ++next; transports.set(id, xlsx(request.method, request.args)); value = {id};
    }
    return Response.json({ok: true, capability, result: {value}});
  }};
}
const client = grants => { const fake = backend(grants); return createHostClient({socket: '/xlsx.sock', fetch: fake.fetch}).then(host => ({host, fake})); };

test('host.xlsx is the Node module over xlsx.control, and a missing grant rejects with XlsxError NOT_GRANTED', async () => {
  assert.deepEqual(HOST_API_METHODS['xlsx.control'], ['open', 'stage', 'start', 'poll', 'cancel', 'close']);
  const {host} = await client(['device.info']);
  assert.deepEqual(Object.keys(host.xlsx), ['XlsxError', 'isAvailable', ...MODULE.flatMap(name => [name, name + 'Async'])]);
  assert.equal(Object.keys(host.xlsx).length, 46);
  assert(Object.isFrozen(host.xlsx));
  await assert.rejects(host.xlsx.isAvailable(), error => error instanceof host.xlsx.XlsxError && error.code === 'NOT_GRANTED'
    && error.capability === 'xlsx.control' && String(error).startsWith('XlsxError [NOT_GRANTED]: '));
});

test('reads and writes dates as Date, reports progress, and rejects with XlsxError codes', async () => {
  const {host, fake} = await client(['xlsx.control']);
  assert.equal(await host.xlsx.isAvailable(), true);
  const rows = await host.xlsx.read('/sdcard/a.xlsx');
  assert(rows[1][0] instanceof Date && rows[1][0].getTime() === 86400000);
  const seen = [];
  assert.deepEqual(await host.xlsx.writeAsync('/sdcard/o.xlsx', [['when'], [new Date(5)]], {onProgress: p => seen.push(p.percent)}),
    {path: '/sdcard/Scripts/o.xlsx', rows: 2, sizeBytes: 9});
  assert.deepEqual(seen, [100]);
  // The operation is Rhino's method name; dates leave as {$d}, functions stay in the facade.
  assert.deepEqual(fake.starts.map(x => [x.name, x.input]), [
    ['isAvailable', []],
    ['read', ['/sdcard/a.xlsx']],
    ['write', ['/sdcard/o.xlsx', [['when'], [{$d: 5}]], {}]],
  ]);
  await assert.rejects(host.xlsx.decrypt('/sdcard/a.xlsx', '/sdcard/b.xlsx', {password: 'x'}), error => error instanceof host.xlsx.XlsxError
    && error.code === 'WRONG_PASSWORD' && String(error) === 'XlsxError [WRONG_PASSWORD]: the password is wrong');
  await assert.rejects(host.xlsx.info(), error => error.code === 'INVALID_ARGUMENT');
  assert.equal(fake.clients.size, 1);
});

test('a workbook streams rows in order, a writer buffers rows and closes with progress, cancel() reaches the host', async () => {
  const {host, fake} = await client(['xlsx.control']);
  const book = await host.xlsx.open('/sdcard/a.xlsx'), sheet = await book.sheet('S');
  assert.equal(sheet.name, 'S');
  assert.deepEqual(await sheet.read(), [[1, 2]]);
  const chunks = [];
  for await (const chunk of sheet.eachRow()) chunks.push(chunk.startRow + ':' + chunk.rows.length + ':' + (chunk.rows[1][0] instanceof Date));
  assert.deepEqual(chunks, ['1:2:true', '3:2:true', '5:2:true']);
  // The callback takes (rows, startRow) as Rhino's eachRow does.
  const starts = [];
  assert.equal(await sheet.eachRow((rows, startRow) => { starts.push(startRow + ':' + rows.length); }), 6);
  assert.deepEqual(starts, ['1:2', '3:2', '5:2']);
  await book.close();
  assert.equal(book.isClosed, true);
  const writer = await host.xlsx.createWriter('/sdcard/o.csv');
  writer.addRow([1]); writer.addRow([2]); writer.addRow([new Date(7)]);
  assert.equal(writer.rowCount, 3);
  const seen = [];
  assert.deepEqual(await writer.closeAsync({onProgress: p => seen.push(p.stage)}), {path: '/sdcard/Scripts/o.csv', rows: 3, sizeBytes: 6});
  assert.deepEqual(seen, ['close']);
  const job = host.xlsx.split('/sdcard/a.xlsx', '/sdcard/out');
  while (!fake.starts.some(x => x.name === 'split')) await new Promise(resolve => setTimeout(resolve, 5));
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(job.cancel(), true);
  await assert.rejects(job, error => error.code === 'CANCELLED');
  const names = fake.starts.map(x => x.name);
  assert.deepEqual(names, ['open', 'workbook.sheet', 'sheet.read', 'sheet.eachRow', 'sheet.eachRow', 'workbook.close', 'createWriter',
    'writer.addRows', 'writer.close', 'split']);
  assert.deepEqual(fake.starts.find(x => x.name === 'writer.addRows').input.slice(1), [[[1], [2], [{$d: 7}]]]);
  for (let n = 0; n < 50 && !fake.cancels.length; n++) await new Promise(resolve => setTimeout(resolve, 10));
  assert.deepEqual(fake.cancels, [fake.starts.at(-1).id]);
});

test('a writer keeps only the rows the host did not accept, counts what addRows sent, and keeps its count after abort (Q100 (a), D201)', async () => {
  const {host, fake} = await client(['xlsx.control']);
  const writer = await host.xlsx.createWriter('/sdcard/o.csv');
  const sends = () => fake.starts.filter(x => x.name === 'writer.addRows');
  fake.failures.push({name: 'writer.addRows', error: {code: 'ERR_AUTOJS6_XLSX_LIMIT_EXCEEDED', message: 'chunk 2 failed', acceptedRows: 600}});
  for (let i = 0; i < 999; i++) writer.addRow([i]);
  await assert.rejects(writer.addRow([999]), error => error.code === 'LIMIT_EXCEEDED' && !('acceptedRows' in error));
  assert.equal(writer.rowCount, 1000);
  await writer.addSheet('next');
  assert.deepEqual(sends().map(x => x.input[1].length), [1000, 400], 'the retry sends only the 400 rows the host did not take');
  assert.deepEqual(sends()[1].input[1][0], [600]);
  fake.failures.push({name: 'writer.addRows', error: {code: 'ERR_AUTOJS6_XLSX_INVALID_ARGUMENT', message: 'row 2 is invalid', acceptedRows: 1}});
  await assert.rejects(writer.addRows([['a'], ['b']]), error => error.code === 'INVALID_ARGUMENT');
  assert.equal(writer.rowCount, 1001, 'as Rhino, the row that left counts');
  writer.addRow(['c']);
  assert.equal(await writer.abort(), null);
  assert.equal(writer.rowCount, 1002, 'as Rhino, abort keeps the count');
  await assert.rejects(writer.addRow(['d']), error => error.code === 'SESSION_CLOSED');
  assert.equal(writer.rowCount, 1002);
  assert.equal(sends().length, 3, 'the aborted row never left');
});

test('calls the script did not await keep the order of rows and sheets around a failed send (Q104 (b))', async () => {
  const {host, fake} = await client(['xlsx.control']);
  const writer = await host.xlsx.createWriter('/sdcard/o.csv');
  fake.failures.push({name: 'writer.addRows', error: {code: 'ERR_AUTOJS6_XLSX_IO_ERROR', message: 'disk full', acceptedRows: 300}});
  const answers = [];
  for (let i = 0; i < 1000; i++) answers.push(writer.addRow(['a', i]));
  answers.push(writer.addRows([['a', 'x']]), writer.addSheet('B'));
  for (let i = 0; i < 5; i++) answers.push(writer.addRow(['b', i]));
  answers.push(writer.close());
  const settled = await Promise.allSettled(answers);
  assert.deepEqual(settled.flatMap((x, i) => x.status === 'rejected' ? [i + ':' + x.reason.code] : []), ['999:IO_ERROR']);
  const names = fake.starts.map(x => x.name).filter(x => x.startsWith('writer.'));
  assert.deepEqual(names, ['writer.addRows', 'writer.addRows', 'writer.addRows', 'writer.addSheet', 'writer.addRows', 'writer.close']);
  const sends = fake.starts.filter(x => x.name === 'writer.addRows').map(x => x.input[1]);
  assert.deepEqual(sends[1], Array.from({length: 700}, (_, i) => ['a', 300 + i]), 'the retry starts at the first row the host did not take');
  assert.deepEqual(sends.slice(2), [[['a', 'x']], Array.from({length: 5}, (_, i) => ['b', i])]);
  assert.equal(writer.rowCount, 1006);
});

test('a cancelled send answers once the host told the rows it took, the next call waits for it, and the retry repeats no row (Q104 (b))', async () => {
  const {host, fake} = await client(['xlsx.control']);
  const writer = await host.xlsx.createWriter('/sdcard/o.csv');
  fake.holding.push('writer.addRows');
  for (let i = 0; i < 999; i++) writer.addRow([i]);
  const sending = writer.addRow([999]);
  while (!fake.starts.some(x => x.name === 'writer.addRows')) await new Promise(resolve => setTimeout(resolve, 5));
  const after = writer.addSheet('next');
  assert.equal(sending.cancel(), true);
  assert.equal(sending.cancel(), false);
  for (let n = 0; n < 100 && !fake.cancelled.length; n++) await new Promise(resolve => setTimeout(resolve, 5));
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.deepEqual(fake.starts.map(x => x.name).filter(x => x.startsWith('writer.')), ['writer.addRows'], 'the next call waits for the answer');
  const {client: owner, id} = fake.cancelled[0];
  fake.send(owner, id, 'reject', {code: 'ERR_AUTOJS6_XLSX_CANCELLED', message: 'XLSX operation cancelled', acceptedRows: 400});
  await assert.rejects(sending, error => error.code === 'CANCELLED' && error.message === 'XLSX operation cancelled' && !('acceptedRows' in error));
  assert.equal(writer.rowCount, 1000);
  assert.equal(await after, null);
  const sends = fake.starts.filter(x => x.name === 'writer.addRows').map(x => x.input[1]);
  assert.deepEqual(sends[1], Array.from({length: 600}, (_, i) => [400 + i]));
  assert.deepEqual(fake.starts.map(x => x.name).filter(x => x.startsWith('writer.')), ['writer.addRows', 'writer.addRows', 'writer.addSheet']);
  assert.equal(writer.rowCount, 1000);
});

test('a viewer session replays an early select and ends with its close event', async () => {
  const {host} = await client(['xlsx.control']);
  const session = await host.xlsx.view('/sdcard/a.xlsx');
  const selected = await new Promise(resolve => session.once('select', resolve));
  assert.deepEqual(selected, {sheet: 'S', row: 1, col: 2, values: ['a']});
  const closing = new Promise(resolve => session.once('close', resolve));
  assert.equal(await session.close({finish: true}), session);
  assert.deepEqual(await closing, {reason: 'finished'});
  assert.equal(session.isClosed, true);
  assert.equal(session.reason, 'finished');
});

test('the batch 5 keys reach the host as given and a viewer taken over ends with reason replaced (3-Tally Q30 (b), Q31 (c), Q35 (a), Q36 (b))', async () => {
  const {host, fake} = await client(['xlsx.control']);
  for (const options of [{outputPassword: 's3cret'}, {outputPassword: null}, {outputPassword: ''}, {outputPassword: undefined, header: false}])
    await host.xlsx.merge(['a.xlsx', 'b.xlsx'], 'c.xlsx', options);
  assert.deepEqual(fake.starts.filter(x => x.name === 'merge').map(x => x.input[2]),
    [{outputPassword: 's3cret'}, {outputPassword: null}, {outputPassword: ''}, {header: false}]);
  const job = host.xlsx.split('a.xlsx', 'out', {by: {rows: 100}, header: false});
  while (!fake.starts.some(x => x.name === 'split')) await new Promise(resolve => setTimeout(resolve, 5));
  assert.deepEqual(fake.starts.find(x => x.name === 'split').input, ['a.xlsx', 'out', {by: {rows: 100}, header: false}]);
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(job.cancel(), true);
  await assert.rejects(job, error => error.code === 'CANCELLED');
  const first = await host.xlsx.view('a.xlsx', {selectable: 'cell'});
  const second = await host.xlsx.view([['x']], {selectable: 'none'});
  const views = fake.starts.filter(x => x.name === 'view');
  assert.deepEqual(views.map(x => x.input[1]), [{selectable: 'cell'}, {selectable: 'none'}]);
  const replaced = new Promise(resolve => first.once('close', resolve));
  fake.send(views[0].client, views[0].id, 'event', {type: 'close', reason: 'replaced'});
  assert.deepEqual(await replaced, {reason: 'replaced'});
  assert.equal(first.isClosed, true);
  assert.equal(first.reason, 'replaced');
  await assert.rejects(first.state(), error => error.code === 'SESSION_CLOSED');
  assert.equal(await first.close(), first);
  assert(!fake.starts.some(x => x.name === 'view.close'), 'closing a replaced session does nothing');
  assert.equal(second.isClosed, false);
  assert.equal(await second.select(2), second);
  assert.deepEqual(fake.starts.find(x => x.name === 'view.select').input, ['view-2', 2]);
  const finished = new Promise(resolve => second.once('close', resolve));
  assert.equal(await second.close({finish: true}), second);
  assert.deepEqual(await finished, {reason: 'finished'});
});

test('arguments above 24 KiB reach the host in 16 KiB stage pieces and start names the upload (Q41 (a))', async () => {
  const {host, fake} = await client(['xlsx.control']);
  await host.xlsx.write('/sdcard/o.xlsx', [['when'], [new Date(5)]]);
  assert.equal(fake.stages.length, 0, 'small arguments go with start');
  const rows = Array.from({length: 1000}, (_, i) => ['中文-' + i, i * 1.5, new Date(i), 'x'.repeat(60)]);
  await host.xlsx.write('/sdcard/big.xlsx', rows, {sheet: 'S'});
  const start = fake.starts.at(-1), bytes = Buffer.byteLength(JSON.stringify(['/sdcard/big.xlsx',
    rows.map(row => row.map(value => value instanceof Date ? {$d: value.getTime()} : value)), {sheet: 'S'}]));
  assert(bytes > 64 * 1024, 'the rows exceed one request');
  assert.equal(fake.stages.length, Math.ceil(bytes / (16 * 1024)));
  assert.equal(fake.stages[0][1], null);
  for (const stage of fake.stages.slice(1)) assert.equal(stage[1], start.upload);
  for (const stage of fake.stages) assert(Buffer.from(stage[2], 'base64').length <= 16 * 1024);
  assert.equal(start.name, 'write');
  assert.equal(start.input[1].length, 1000);
  assert.deepEqual(start.input[1][999], ['中文-999', 1498.5, {$d: 999}, 'x'.repeat(60)]);
  assert.equal(fake.staged.size, 0);
  // A writer's chunk of 1000 rows is staged as well.
  const writer = await host.xlsx.createWriter('/sdcard/o.csv'), before = fake.stages.length;
  for (const row of rows) writer.addRow(row);
  await writer.close();
  assert(fake.stages.length > before);
  const chunk = fake.starts.find(x => x.name === 'writer.addRows');
  assert.equal(chunk.input[1].length, 1000);
  assert.notEqual(chunk.upload, null);
  assert.equal(fake.staged.size, 0);
});

test('Sheet reads index / rows / cols / dimension as Promises of the live figures, one host call each (3-Tally Sheet Q110 (b))', async () => {
  const {host, fake} = await client(['xlsx.control']);
  const book = await host.xlsx.open('/sdcard/a.xlsx');
  const sheet = await book.sheet('S');
  assert.deepEqual(Object.keys(sheet).slice(0, 5), ['name', 'index', 'rows', 'cols', 'dimension']);
  const reading = sheet.rows;
  assert(reading instanceof Promise);
  assert.deepEqual(await Promise.all([sheet.index, reading, sheet.cols, sheet.dimension]), [1, 3, 2, 'A1:B3']);
  assert.equal(fake.starts.filter(x => x.name === 'sheet.properties').length, 4);
  await book.close();
});

test('a viewer session has the EventEmitter members of Rhino: prepend order, sticky arguments, the listener limit, getTimer null (3-Tally Sheet Q111 (b))', async () => {
  const {host} = await client(['xlsx.control']);
  const session = await host.xlsx.view('/sdcard/a.xlsx');
  for (const name of ['emit', 'emitSticky', 'eventNames', 'getMaxListeners', 'getTimer', 'listeners', 'prependListener', 'prependOnceListener', 'setMaxListeners'])
    assert.equal(typeof session[name], 'function', name);
  const calls = [], added = [];
  session.on('newListener', name => added.push(name));
  const a = (...args) => calls.push(['a', ...args]), b = (...args) => calls.push(['b', ...args]);
  session.on('custom', a);
  session.prependOnceListener('custom', b);
  assert.equal(session.emit('custom', 1), true);
  assert.equal(session.emit('custom', 2), true);
  assert.equal(session.emit('nobody'), false);
  assert.deepEqual(calls, [['b', 1], ['a', 1], ['a', 2]]);
  assert.equal(session.emitSticky('ready', 'x'), false);
  session.once('ready', a);
  assert.deepEqual(calls.at(-1), ['a', 'x']);
  assert.deepEqual(session.listeners('ready'), []);
  assert.deepEqual(added, ['newListener', 'custom', 'custom', 'ready']);
  assert.deepEqual(session.eventNames(), ['newListener', 'custom', 'ready']);
  assert.equal(session.setMaxListeners(1).getMaxListeners(), 1);
  assert.throws(() => session.prependListener('custom', b), {name: 'RangeError', message: 'Max listeners exceeded: 1.'});
  assert.equal(session.getTimer(), null);
  // The early select of the viewer still waits for a listener.
  session.setMaxListeners(10);
  const selected = await new Promise(resolve => session.prependListener('select', resolve));
  assert.deepEqual(selected, {sheet: 'S', row: 1, col: 2, values: ['a']});
  await session.close({finish: true});
});

test('fill, renderImage, the chart members of a Sheet and Writer#addChart reach the host as Rhino calls them; a render without an output resolves a frozen image handle (3-Tally Sheet P11.2)', async () => {
  const {host, fake} = await client(['xlsx.control']);
  const seen = [];
  const filled = await host.xlsx.fill('/sdcard/t.xlsx', '/sdcard/o.xlsx', {at: new Date(5), onProgress: p => seen.push(p.stage)});
  assert.deepEqual(filled.sheets, [{name: 'S', rows: 3, cols: 2}]);
  await host.xlsx.fillAsync('/sdcard/t.xlsx', '/sdcard/o.xlsx', {n: 1}, {missing: 'keep'});
  const written = await host.xlsx.renderImage('/sdcard/a.xlsx', '/sdcard/a.png', {scale: 2, onProgress: p => seen.push(p.stage)});
  assert.equal(written.path, '/sdcard/a.png');
  assert(!Object.isFrozen(written));
  const image = await host.xlsx.renderImageAsync([['a', 1]], {title: 'T'});
  assert.deepEqual(image, HANDLE);
  assert(Object.isFrozen(image));
  assert.deepEqual(seen, ['fill', 'render']);
  const book = await host.xlsx.open('/sdcard/a.xlsx'), sheet = await book.sheet('S');
  for (const name of ['renderImage', 'addChart', 'charts', 'removeChart', 'updateChart'])
    assert.equal(typeof sheet[name] + typeof sheet[name + 'Async'], 'functionfunction', name);
  const spec = {type: 'column', categories: 'A2:A4', series: [{values: 'B2:B4'}]};
  assert.deepEqual(await sheet.addChart(spec), CHART);
  assert.equal((await sheet.chartsAsync())[0].index, 1);
  assert.deepEqual(await sheet.updateChart(1, {title: 'T'}), CHART);
  await sheet.removeChartAsync(1);
  assert(Object.isFrozen(await sheet.renderImage({range: 'A1:B3'})));
  await book.close();
  const writer = await host.xlsx.createWriter('/sdcard/o.xlsx');
  writer.addRow([1]); writer.addRow([2]);
  assert.deepEqual(await writer.addChart(spec), CHART);
  await writer.close();
  assert.deepEqual(fake.starts.map(x => x.name), ['fill', 'fill', 'renderImage', 'renderImage', 'open', 'workbook.sheet', 'sheet.addChart',
    'sheet.charts', 'sheet.updateChart', 'sheet.removeChart', 'sheet.renderImage', 'workbook.close', 'createWriter', 'writer.addRows',
    'writer.addChart', 'writer.close']);
  const input = name => fake.starts.filter(x => x.name === name).map(x => x.input);
  // The data object as the last argument gives its onProgress, as in Rhino; dates leave as {$d}.
  assert.deepEqual(input('fill'), [['/sdcard/t.xlsx', '/sdcard/o.xlsx', {at: {$d: 5}}], ['/sdcard/t.xlsx', '/sdcard/o.xlsx', {n: 1}, {missing: 'keep'}]]);
  assert.deepEqual(input('renderImage'), [['/sdcard/a.xlsx', '/sdcard/a.png', {scale: 2}], [[['a', 1]], {title: 'T'}]]);
  assert.deepEqual(input('sheet.removeChart')[0].slice(1), [1]);
  assert.deepEqual(input('sheet.updateChart')[0].slice(1), [1, {title: 'T'}]);
  assert.deepEqual(input('writer.addRows')[0].slice(1), [[[1], [2]]]);
  assert.deepEqual(input('writer.addChart')[0].slice(1), [spec]);
  await assert.rejects(host.xlsx.fill('/sdcard/t.xlsx', '/sdcard/o.xlsx'), error => error.code === 'INVALID_ARGUMENT'
    && error.message === 'xlsx.fill needs at least 3 argument(s), got 2');
});
