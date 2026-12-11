const list = document.getElementById('list');
const empty = document.getElementById('empty');
const form = document.getElementById('add-form');
const input = document.getElementById('title');
const errorEl = document.getElementById('error');

async function api(path, options) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

function render(tasks) {
  list.innerHTML = '';
  empty.hidden = tasks.length > 0;

  for (const task of tasks) {
    const li = document.createElement('li');
    li.className = task.completed ? 'done' : '';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () =>
      run(() =>
        api(`/api/tasks/${task.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ completed: checkbox.checked }),
        })
      )
    );

    const title = document.createElement('span');
    title.textContent = task.title;

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', () =>
      run(() => api(`/api/tasks/${task.id}`, { method: 'DELETE' }))
    );

    li.append(checkbox, title, del);
    list.appendChild(li);
  }
}

async function run(action) {
  errorEl.textContent = '';
  try {
    await action();
    render(await api('/api/tasks'));
  } catch (err) {
    errorEl.textContent = err.message;
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  input.value = '';
  run(() => api('/api/tasks', { method: 'POST', body: JSON.stringify({ title }) }));
});

run(async () => {});
