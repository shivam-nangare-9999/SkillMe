// 1. Task Array

let tasks = [
    {
        id: 1,
        title: "Learn HTML Basics",
        priority: "high",
        status: "todo"
    },
    {
        id: 2,
        title: "Practice CSS Flexbox",
        priority: "medium",
        status: "todo"
    },
    {
        id: 3,
        title: "Learn JavaScript",
        priority: "low",
        status: "todo"
    },
    {
        id: 4,
        title: "Design Website Homepage",
        priority: "high",
        status: "doing"
    },
    {
        id: 5,
        title: "Create Navigation Bar",
        priority: "medium",
        status: "doing"
    },
    {
        id: 6,
        title: "Create Project Folder",
        priority: "low",
        status: "done"
    }
];


// 2. Select HTML Elements

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskPriority = document.getElementById("task-priority");

const board = document.getElementById("board");


// 3. Status Order

const statuses = ["todo", "doing", "done"];


// 4. Render Function

function render() {

    const todoList = document.getElementById("todo-list");
    const doingList = document.getElementById("doing-list");
    const doneList = document.getElementById("done-list");

    const lists = {
        todo: todoList,
        doing: doingList,
        done: doneList
    };

    // Clear old cards

    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";


    // Create cards

    tasks.forEach(function(task) {

        const card = document.createElement("article");

        card.className = "task-card";

        card.innerHTML = `
            <h3 class="task-title">${escapeHTML(task.title)}</h3>

            <span class="priority priority-${task.priority}">
                ${task.priority.toUpperCase()}
            </span>

            <div class="task-actions">

                <button
                    class="move-btn"
                    data-action="left"
                    data-id="${task.id}"
                    ${task.status === "todo" ? "disabled" : ""}
                >
                    ← Move
                </button>

                <button
                    class="move-btn"
                    data-action="right"
                    data-id="${task.id}"
                    ${task.status === "done" ? "disabled" : ""}
                >
                    Move →
                </button>

                <button
                    class="delete-btn"
                    data-action="delete"
                    data-id="${task.id}"
                >
                    Delete
                </button>

            </div>
        `;

        lists[task.status].appendChild(card);

    });


    // Update task counts

    document.getElementById("todo-count").textContent =
        tasks.filter(task => task.status === "todo").length;

    document.getElementById("doing-count").textContent =
        tasks.filter(task => task.status === "doing").length;

    document.getElementById("done-count").textContent =
        tasks.filter(task => task.status === "done").length;

}


// 5. Prevent HTML Injection

function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


// 6. Add New Task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    const priority = taskPriority.value;

    // Reject empty title

    if (title === "") {
        alert("Please enter a task name!");
        return;
    }


    // Create new task

    const newTask = {

        id: Date.now(),

        title: title,

        priority: priority,

        status: "todo"

    };


    tasks.push(newTask);

    taskInput.value = "";

    taskPriority.value = "low";

    render();

});


// 7. Event Delegation

board.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button || !board.contains(button)) {
        return;
    }

    const taskId = Number(button.dataset.id);

    const action = button.dataset.action;


    // Find task

    const task = tasks.find(function(task) {
        return task.id === taskId;
    });

    if (!task) {
        return;
    }


    // Delete Task

    if (action === "delete") {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmDelete) {

            tasks = tasks.filter(function(task) {
                return task.id !== taskId;
            });

            render();

        }

        return;
    }


    // Move Task

    const currentIndex = statuses.indexOf(task.status);

    if (action === "right" && currentIndex < statuses.length - 1) {

        task.status = statuses[currentIndex + 1];

    }

    if (action === "left" && currentIndex > 0) {

        task.status = statuses[currentIndex - 1];

    }

    render();

});


// 8. Initial Render

render();