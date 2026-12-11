const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

async function withServer(fn) {
  const server = createApp().listen(0);
  const base = `http://127.0.0.1:${server.address().port}/api/tasks`;
  try {
    await fn(base);
  } finally {
    server.close();
  }
}

const json = (body, method = 'POST') => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

test('add, complete and delete a task', async () => {
  await withServer(async (base) => {
    const created = await fetch(base, json({ title: 'Write docs' }));
    assert.strictEqual(created.status, 201);
    const task = await created.json();
    assert.deepStrictEqual(task, { id: 1, title: 'Write docs', completed: false });

    const done = await (await fetch(`${base}/${task.id}`, { method: 'PATCH' })).json();
    assert.strictEqual(done.completed, true);

    const del = await fetch(`${base}/${task.id}`, { method: 'DELETE' });
    assert.strictEqual(del.status, 204);
    assert.deepStrictEqual(await (await fetch(base)).json(), []);
  });
});

test('rejects empty titles and unknown ids', async () => {
  await withServer(async (base) => {
    assert.strictEqual((await fetch(base, json({ title: '  ' }))).status, 400);
    assert.strictEqual((await fetch(`${base}/99`, { method: 'DELETE' })).status, 404);
    assert.strictEqual((await fetch(`${base}/99`, { method: 'PATCH' })).status, 404);
  });
});
