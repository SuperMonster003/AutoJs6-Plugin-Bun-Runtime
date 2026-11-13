import test from 'node:test';
import assert from 'node:assert/strict';
import {createHostClient, HOST_API_METHODS} from '../../app/src/main/assets/autojs6/host-client.mjs';

// host.xlsx is the facade of Node's xlsx module (tools/host-client/sync-xlsx.mjs keeps them equal). Every call is an automation
// task of xlsx.control (start, then poll for the result) on one client of the host's xlsx route: start answers an operation id
// whose progress / rows / resolve / reject / event come from poll. xlsx.control answers every operation (3-Tally Sheet Q23 (a)).
const MODULE = ['info', 'sheetNames', 'read', 'readAll', 'write', 'writeAll', 'append', 'convert', 'toCsv', 'merge', 'split', 'dedupe',
  'recalc', 'encrypt', 'decrypt', 'sniff', 'open', 'create', 'createWriter', 'view'];
function backend(grants) {
  const transports = new Map(), clients = new Map(), starts = [], cancels = [], held = new Map(); let next = 0;
  const send = (client, id, type, value) => clients.get(client)?.push({id, data: Buffer.from(JSON.stringify({type, value})).toString('base64'), last: true});
  function xlsx(method, args) {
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
    else if (name === 'read') send(client, id, 'resolve', [['when', 'n'], [{$d: 86400000}, 1]]);
    else if (name === 'write') {
      send(client, id, 'progress', {percent: 100, stage: 'write'});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/o.xlsx', rows: 2, sizeBytes: 9});
    } else if (name === 'decrypt') send(client, id, 'reject', {code: 'ERR_AUTOJS6_XLSX_WRONG_PASSWORD', message: 'the password is wrong'});
    else if (name === 'split') held.set('split', id);
    else if (name === 'open') send(client, id, 'resolve', {id: 'book-1', type: 'Workbook', format: 'xlsx', mode: 'edit'});
    else if (name === 'workbook.sheet') send(client, id, 'resolve', {id: 'sheet-1', type: 'Sheet', name: input[1], workbook: input[0]});
    else if (name === 'sheet.read') send(client, id, 'resolve', [[1, 2]]);
    else if (name === 'sheet.eachRow') {
      for (let i = 0; i < 3; i++) send(client, id, 'rows', {rows: [[i], [{$d: i}]], startRow: i * 2 + 1});
      send(client, id, 'resolve', null);
    } else if (name === 'createWriter') send(client, id, 'resolve', {id: 'writer-1', type: 'Writer', format: 'csv'});
    else if (name === 'writer.close') {
      send(client, id, 'progress', {percent: 100, stage: 'close'});
      send(client, id, 'resolve', {path: '/sdcard/Scripts/o.csv', rows: 3, sizeBytes: 6});
    } else if (name === 'view') {
      // A select event may come before the answer of view.
      send(client, id, 'event', {type: 'select', sheet: 'S', row: 1, col: 2, values: ['a']});
      send(client, id, 'resolve', {id: 'view-1', type: 'SheetViewSession'});
      held.set('view', {client, id});
    } else if (name === 'view.close') {
      const view = held.get('view');
      send(view.client, view.id, 'event', {type: 'close', reason: 'finished'});
      send(client, id, 'resolve', null);
    } else send(client, id, 'resolve', null);
    return {id};
  }
  return {starts, cancels, clients, async fetch(url, init) {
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
      const id = 'transport-' + ++next; transports.set(id, xlsx(request.method, request.args)); value = {id};
    }
    return Response.json({ok: true, capability, result: {value}});
  }};
}
const client = grants => { const fake = backend(grants); return createHostClient({socket: '/xlsx.sock', fetch: fake.fetch}).then(host => ({host, fake})); };

test('host.xlsx is the Node module over xlsx.control, and a missing grant rejects with XlsxError NOT_GRANTED', async () => {
  assert.deepEqual(HOST_API_METHODS['xlsx.control'], ['open', 'start', 'poll', 'cancel', 'close']);
  const {host} = await client(['device.info']);
  assert.deepEqual(Object.keys(host.xlsx), ['XlsxError', 'isAvailable', ...MODULE.flatMap(name => [name, name + 'Async'])]);
  assert.equal(Object.keys(host.xlsx).length, 42);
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
