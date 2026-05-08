const express = require('express');
const app = express();

app.use(express.json());

// Sample Tasks
let tasks = [
    {
        id: 1,
        title: "Complete Assignment",
        status: "Pending"
    },
    {
        id: 2,
        title: "Learn Express",
        status: "Completed"
    }
];

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Task Manager API');
});

// Get All Tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Get Task By ID
app.get('/tasks/:id', (req, res) => {

    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.json(task);
});

// Create Task
app.post('/tasks', (req, res) => {

    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        status: req.body.status
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task added successfully",
        task: newTask
    });
});

// Update Task
app.put('/tasks/:id', (req, res) => {

    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.title = req.body.title || task.title;
    task.status = req.body.status || task.status;

    res.json({
        message: "Task updated successfully",
        task: task
    });
});

// Delete Task
app.delete('/tasks/:id', (req, res) => {

    const index = tasks.findIndex(t => t.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const deletedTask = tasks.splice(index, 1);

    res.json({
        message: "Task deleted successfully",
        task: deletedTask
    });
});

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});