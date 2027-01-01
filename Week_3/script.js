
// Get HTML Elements

const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const priorityInput = document.getElementById("task-priority");

const board = document.getElementById("board");

const searchInput = document.getElementById("search-input");
const importBtn = document.getElementById("import-btn");
const importMessage = document.getElementById("import-message");


// Load tasks from localStorage

let tasks = [];

try {
    const savedTasks = localStorage.getItem("taskflowTasks");

    tasks = savedTasks ? JSON.parse(savedTasks) : [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }

} catch (error) {
    console.error("Error loading tasks:", error);
    tasks = [];
}


// Save tasks in localStorage

function saveTasks() {

    localStorage.setItem("taskflowTasks", JSON.stringify(tasks));

}


// Status of columns

const statuses = ["todo", "doing", "done"];


// Escape HTML

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });

}


// Render Function

function render() {

    const todoList = document.getElementById("todo-list");
    const doingList = document.getElementById("doing-list");
    const doneList = document.getElementById("done-list");

    const lists = {
        todo: todoList,
        doing: doingList,
        done: doneList
    };

    // Clear all lists

    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    // Search filter

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredTasks = tasks.filter(function (task) {
        return String(task.title || "").toLowerCase().includes(searchText);
    });

    // Display tasks

    filteredTasks.forEach(function (task) {

        const card = document.createElement("article");

        card.className = "task-card";

        card.innerHTML = `
            <h3>${escapeHTML(task.title)}</h3>

            <span class="priority ${task.priority}">
                ${task.priority.toUpperCase()}
            </span>

            <div class="task-actions">

                <button
                    data-action="left"
                    data-id="${task.id}"
                    ${task.status === "todo" ? "disabled" : ""}
                >
                    ←
                </button>

                <button
                    data-action="right"
                    data-id="${task.id}"
                    ${task.status === "done" ? "disabled" : ""}
                >
                    →
                </button>

                <button
                    data-action="delete"
                    data-id="${task.id}"
                >
                    Delete
                </button>

            </div>
        `;

        if (lists[task.status]) {
            lists[task.status].appendChild(card);
        }

    });


    // Update counts using original tasks array

    document.getElementById("todo-count").textContent =
        tasks.filter(task => task.status === "todo").length;

    document.getElementById("doing-count").textContent =
        tasks.filter(task => task.status === "doing").length;

    document.getElementById("done-count").textContent =
        tasks.filter(task => task.status === "done").length;

}


// Add new task

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priorityInput.value,
        status: "todo"
    };

    tasks.push(newTask);

    saveTasks();

    form.reset();

    priorityInput.value = "low";

    render();

});


// Move and Delete Tasks

board.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const taskId = Number(button.dataset.id);

    const action = button.dataset.action;

    const task = tasks.find(function (task) {
        return task.id === taskId;
    });

    if (!task) {
        return;
    }


    // Delete task

    if (action === "delete") {

        const confirmDelete = confirm("Are you sure you want to delete this task?");

        if (confirmDelete) {

            tasks = tasks.filter(function (task) {
                return task.id !== taskId;
            });

        } else {
            return;
        }

    }


    // Move task

    else {

        let currentIndex = statuses.indexOf(task.status);

        if (action === "left") {
            currentIndex--;
        }

        if (action === "right") {
            currentIndex++;
        }

        if (currentIndex >= 0 && currentIndex < statuses.length) {
            task.status = statuses[currentIndex];
        }

    }

    saveTasks();

    render();

});


// Search Tasks

searchInput.addEventListener("input", function () {

    render();

});


// Import Sample Tasks from API

importBtn.addEventListener("click", async function () {

    importBtn.disabled = true;

    importBtn.textContent = "Importing...";

    importMessage.textContent = "";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        const importedTasks = data.map(function (item) {

            return {
                id: Date.now() + item.id,
                title: item.title,
                priority: "low",
                status: item.completed ? "done" : "todo"
            };

        });

        tasks.push(...importedTasks);

        saveTasks();

        render();

        importMessage.textContent = "5 sample tasks imported successfully!";

    } catch (error) {

        console.error("Import error:", error);

        importMessage.textContent =
            "Unable to import tasks. Please check your internet connection and try again.";

    } finally {

        importBtn.disabled = false;

        importBtn.textContent = "Import Sample Tasks";

    }

});


// Initial Render

render();
