const tasks = require('../models/taskModel');

exports.getTasks = (req, res) => {
    res.json(tasks);
};

exports.addTask = (req, res) => {

    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        status: req.body.status
    };

    tasks.push(newTask);

    res.json({
        message: "Task Added",
        task: newTask
    });
};