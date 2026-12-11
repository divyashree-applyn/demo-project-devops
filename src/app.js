const path = require('path');
const express = require('express');

function createApp() {
  const app = express();
  const tasks = [];
  let nextId = 1;

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.get('/api/tasks', (req, res) => {
    res.json(tasks);
  });

  app.post('/api/tasks', (req, res) => {
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    if (!title) {
      return res.status(400).json({ error: 'title is required' });
    }
    const task = { id: nextId++, title, completed: false };
    tasks.push(task);
    res.status(201).json(task);
  });

  // Toggles completion, or sets it explicitly when `completed` is a boolean in the body.
  app.patch('/api/tasks/:id', (req, res) => {
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) {
      return res.status(404).json({ error: 'task not found' });
    }
    task.completed =
      typeof req.body.completed === 'boolean' ? req.body.completed : !task.completed;
    res.json(task);
  });

  app.delete('/api/tasks/:id', (req, res) => {
    const index = tasks.findIndex((t) => t.id === Number(req.params.id));
    if (index === -1) {
      return res.status(404).json({ error: 'task not found' });
    }
    tasks.splice(index, 1);
    res.status(204).end();
  });

  return app;
}

module.exports = { createApp };
