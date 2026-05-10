const express = require("express");

const fs = require("fs");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

function readTasks() {

    const data = fs.readFileSync("tasks.json");

    return JSON.parse(data);

}

function writeTasks(tasks) {

    fs.writeFileSync(
        "tasks.json",
        JSON.stringify(tasks, null, 2)
    );

}

app.get("/tasks", (req, res) => {

    const tasks = readTasks();

    res.json(tasks);

});

app.post("/add-task", (req, res) => {

    const tasks = readTasks();

    tasks.push(req.body);

    writeTasks(tasks);

    res.json({ message: "Task Added" });

});

app.put("/complete-task/:index", (req, res) => {

    const tasks = readTasks();

    tasks[req.params.index].completed = true;

    writeTasks(tasks);

    res.json({ message: "Task Completed" });

});

app.delete("/delete-task/:index", (req, res) => {

    const tasks = readTasks();

    tasks.splice(req.params.index, 1);

    writeTasks(tasks);

    res.json({ message: "Task Deleted" });

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});