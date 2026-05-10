const taskList = document.getElementById("taskList");

fetchTasks();

function fetchTasks() {

    fetch("http://localhost:3000/tasks")

        .then(response => response.json())

        .then(data => {

            taskList.innerHTML = "";

            data.forEach((task, index) => {

                taskList.innerHTML += `

        <div class="task-card">

          <span class="${task.completed ? 'completed' : ''}">
            ${task.name}
          </span>

          <div>

            <button onclick="completeTask(${index})">
              Complete
            </button>

            <button onclick="deleteTask(${index})">
              Delete
            </button>

          </div>

        </div>

      `;
            });

        });

}

function addTask() {

    const taskInput = document.getElementById("taskInput");

    const task = taskInput.value;

    fetch("http://localhost:3000/add-task", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: task,
            completed: false
        })

    })

        .then(() => {

            taskInput.value = "";

            fetchTasks();

        });

}

function completeTask(index) {

    fetch(`http://localhost:3000/complete-task/${index}`, {

        method: "PUT"

    })

        .then(() => fetchTasks());

}

function deleteTask(index) {

    fetch(`http://localhost:3000/delete-task/${index}`, {

        method: "DELETE"

    })

        .then(() => fetchTasks());

}