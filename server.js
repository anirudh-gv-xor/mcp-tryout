const express = require('express');
const app = express();

let tasks = [
  { id: 1, title: 'Learn Express', completed: false },
  { id: 2, title: 'Break things intentionally', completed: false }
];

// GET all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// GET single task by id
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// CREATE task
app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.status(200).json(newTask);
});

// UPDATE task
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
  }
  task.title = req.body.title;
  task.completed = req.body.completed;
  res.json(task);
});

// DELETE task
app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));
  tasks.splice(index, 1);
  res.status(204).send();
});

app.use(express.json());

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

git init -b main
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main