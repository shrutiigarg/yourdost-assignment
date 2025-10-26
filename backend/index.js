const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
app.use(bodyParser.json());

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Welcome to the To-Do API! Use /todos to manage your tasks.');
});


// Helper functions to read/write todos.json
function readTodos() {
    const data = fs.readFileSync('todos.json', 'utf8');
    return JSON.parse(data);
}

function writeTodos(todos) {
    fs.writeFileSync('todos.json', JSON.stringify(todos, null, 2));
}

// GET  → get all todos
app.get('/todos', (req, res) => {
    const todos = readTodos();
    res.json(todos);
});

// POST  → create a new todo
app.post('/todos', (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    const todos = readTodos();
    const newTodo = {
        id: todos.length ? todos[todos.length - 1].id + 1 : 1,
        title,
        completed: false
    };

    todos.push(newTodo);
    writeTodos(todos);
    res.status(201).json(newTodo);
});

// PUT /todos/:id → update a todo
app.put('/todos/:id', (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;

    const todos = readTodos();
    const todo = todos.find(t => t.id === parseInt(id));

    if (!todo) return res.status(404).json({ error: 'Todo not found' });

    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = completed;

    writeTodos(todos);
    res.json(todo);
});

// DELETE /todos/:id → delete a todo
app.delete('/todos/:id', (req, res) => {
    const { id } = req.params;
    let todos = readTodos();

    const todoIndex = todos.findIndex(t => t.id === parseInt(id));
    if (todoIndex === -1) return res.status(404).json({ error: 'Todo not found' });

    const deletedTodo = todos.splice(todoIndex, 1)[0];
    writeTodos(todos);
    res.json(deletedTodo);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
