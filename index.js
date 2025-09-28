const express = require('express');


const tasks = [
    { id: 1, title: "Learn DSA", done: false },
    { id: 2, title: "Build API", done: false }
];

const app = express();
const port = 3000;

app.use(express.json());// for JSON requests
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send("Hello World!");
});


app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/addTasks", (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        done: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put("/updateTask/:id", (req, res) => {
    const taskId = parseInt(req.params.id);
    const currentTask = tasks.find((each) => each.id === taskId);
    if (Object.keys(currentTask).length) {
        currentTask.title = req.body?.title;
        currentTask.done = req.body?.done;
        res.json(currentTask);
    } else {
        res.send("failed");
    }
});

app.delete("/deleteTask/:id", (req, res) => {
    const taskId = parseInt(req.params.id);
    const currentTask = tasks.find((each) => each.id === taskId);
    if (Object.keys(currentTask).length) {
        const index = tasks.indexOf(currentTask);
        tasks.splice(index, 1);
        res.json({ message: "Task deleted successfully" });
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});