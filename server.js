const express = require('express');
const app = express();

let tasks = [
  { id: 1, title: 'Learn Express', completed: false },
  { id: 2, title: 'Break things intentionally', completed: false }
];
let nextTaskId = Math.max(...tasks.map((task) => task.id)) + 1;

app.use(express.json());

// GET all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// GET single task by id
app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// CREATE task
app.post('/tasks', (req, res) => {
  if (typeof req.body?.title !== 'string' || !req.body.title.trim()) {
    return res.status(400).json({ error: 'A non-empty title is required' });
  }

  const newTask = {
    id: nextTaskId++,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// UPDATE task
app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  if (
    typeof req.body?.title !== 'string' ||
    !req.body.title.trim() ||
    typeof req.body.completed !== 'boolean'
  ) {
    return res.status(400).json({ error: 'A non-empty title and completed boolean are required' });
  }

  task.title = req.body.title;
  task.completed = req.body.completed;
  res.json(task);
});

// DELETE task
app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});