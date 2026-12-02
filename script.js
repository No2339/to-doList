
const taskInput = document.querySelector("#task");
const addButton = document.querySelector("#add");
const taskList = document.querySelector("#list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create Task
function createTask(task, index) {
    const li = document.createElement("li");

    if (task.completed) {
        li.classList.add("completed");
    }

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    // Done Button
    const doneButton = document.createElement("button");
    doneButton.textContent = "Done";

    doneButton.addEventListener("click", function () {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    });

    // Edit Button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    editButton.addEventListener("click", function () {
        const newText = prompt("Enter the new task:", task.text);

        if (newText && newText.trim()) {
            tasks[index].text = newText.trim();
            saveTasks();
            renderTasks();
        }
    });

    // Delete Button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    });

    li.appendChild(taskText);
    li.appendChild(doneButton);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
}

// Display Tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {
        createTask(task, index);
    });
}

// Add New Task
addButton.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

// Add Task With Enter Key
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addButton.click();
    }
});

// Initial Render
renderTasks();
