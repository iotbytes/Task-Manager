const taskInput = document.getElementById('inputBox');
const actionBtn = document.getElementById('addBtn');
const taskList = document.getElementById('todoList');

let currentEditEvent = null;

// Function to add task
const addTask = () => {
    const taskText = taskInput.value.trim();
    if (taskText.length <= 0) {
        alert("You must write something in your task");
        return false;
    }

    if (actionBtn.value === "Edit") {
        updateLocalTasks(currentEditEvent.target.previousElementSibling.innerHTML);
        currentEditEvent.target.previousElementSibling.innerHTML = taskText;
        actionBtn.value = "Add";
        taskInput.value = "";
    } else {
        // Creating task item
        const taskItem = document.createElement("li");
        const taskParagraph = document.createElement("p");
        taskParagraph.innerHTML = taskText;
        taskItem.appendChild(taskParagraph);

        // Creating Edit Button
        const editButton = document.createElement("button");
        editButton.innerText = "Edit";
        editButton.classList.add("btn", "editBtn");
        taskItem.appendChild(editButton);

        // Creating Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.innerText = "Remove";
        deleteButton.classList.add("btn", "deleteBtn");
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
        taskInput.value = "";

        saveLocalTasks(taskText);
    }
}

// Function to handle edit/delete
const handleTaskUpdate = (e) => {
    if (e.target.innerHTML === "Remove") {
        taskList.removeChild(e.target.parentElement);
        deleteLocalTasks(e.target.parentElement);
    }

    if (e.target.innerHTML === "Edit") {
        taskInput.value = e.target.previousElementSibling.innerHTML;
        taskInput.focus();
        actionBtn.value = "Edit";
        currentEditEvent = e;
    }
}

// Save task to localStorage
const saveLocalTasks = (task) => {
    let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get tasks from localStorage
const getLocalTasks = () => {
    let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
    tasks.forEach(task => {
        const taskItem = document.createElement("li");
        const taskParagraph = document.createElement("p");
        taskParagraph.innerHTML = task;
        taskItem.appendChild(taskParagraph);

        const editButton = document.createElement("button");
        editButton.innerText = "Edit";
        editButton.classList.add("btn", "editBtn");
        taskItem.appendChild(editButton);

        const deleteButton = document.createElement("button");
        deleteButton.innerText = "Remove";
        deleteButton.classList.add("btn", "deleteBtn");
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
    });
}

// Delete task from localStorage
const deleteLocalTasks = (taskElement) => {
    let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
    let taskText = taskElement.children[0].innerHTML;
    let taskIndex = tasks.indexOf(taskText);
    tasks.splice(taskIndex, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log(taskIndex);
}

// Update task in localStorage
const updateLocalTasks = (oldTask) => {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    let taskIndex = tasks.indexOf(oldTask);
    tasks[taskIndex] = taskInput.value;
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.addEventListener('DOMContentLoaded', getLocalTasks);
actionBtn.addEventListener('click', addTask);
taskList.addEventListener('click', handleTaskUpdate);
