const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const taskList = document.getElementById('taskList');

// Load tasks
window.addEventListener('load', () => {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => createTask(task));
});

// Add task
addBtn.addEventListener('click', () => {
    const text = input.value.trim();

    if (text !== "") {
        const task = {
            id: Date.now(),
            text: text
        };

        saveTask(task);
        createTask(task);
        input.value = "";
    }
});

// Create task element
function createTask(task) {
    const li = document.createElement('li');
    li.dataset.id = task.id;

    const span = document.createElement('span');
    span.textContent = task.text;

    const editBtn = document.createElement('button');
    editBtn.textContent = "edit";
    editBtn.style.backgroundColor = "#007bff";

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "delete";
    deleteBtn.style.backgroundColor = "#dc3545";

    // Edit task
    editBtn.addEventListener('click', () => {
        const newText = prompt("Edit task:", span.textContent);

        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText.trim();
            updateTask(task.id, newText.trim());
        }
    });

    // Delete task
    deleteBtn.addEventListener('click', () => {
        deleteTask(task.id);
        li.remove();
    });

    const btns = document.createElement('div');
    btns.className = "task-buttons";

    btns.append(editBtn, deleteBtn);
    li.append(span, btns);
    taskList.appendChild(li);
}

// Save task
function saveTask(task) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update task
function updateTask(id, newText) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach(task => {
        if (task.id === id) {
            task.text = newText;
        }
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Delete one task
function deleteTask(id) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Clear all tasks
clearBtn.addEventListener('click', () => {
    localStorage.removeItem('tasks');
    taskList.innerHTML = "";
});