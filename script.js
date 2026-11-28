
const todo = document.getElementById('todo');
const progress = document.getElementById('in-progress');
const done = document.getElementById('done');

const columns = [todo, progress, done];

let draggedItem = null;
let taskdata = JSON.parse(localStorage.getItem("tasks")) || [];

// 1. Update task counts
function updateCount() {
    columns.forEach((column) => {
        const count = column.querySelector('.right');

        if (count) {
            count.innerText = column.querySelectorAll('.task1').length;
        }
    });
}

// 2. Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(taskdata));
}

// 3. Get the status of a column
function getStatus(column) {
    if (column === todo) return "todo";
    if (column === progress) return "in-progress";
    if (column === done) return "done";

    return "todo";
}

// 4. Create a task card
function createTask(task) {
    const div = document.createElement('div');

    div.dataset.taskId = task.id;
    div.classList.add('task1');
    div.setAttribute('draggable', 'true');

    const title = document.createElement('h2');
    title.textContent = task.title;

    const description = document.createElement('p');
    description.textContent = task.description;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    div.append(title, description, deleteBtn);

    div.addEventListener('dragstart', () => {
        draggedItem = div;
    });

    deleteBtn.addEventListener('click', () => {
        deleteTask(task, div);
    });

    return div;
}

// 5. Delete a task
function deleteTask(task, div) {
    div.remove();

    taskdata = taskdata.filter((item) => item.id !== task.id);

    saveTasks();
    updateCount();
}

// 6. Add a new task
function addNewTask() {
    const title = taskInput.value.trim();
    const description = taskDescription.value.trim();

    if (title === "" || description === "") {
        alert("Please fill in both fields");
        return;
    }

    const exists = taskdata.some((task) => {
        return task.title.toLowerCase() === title.toLowerCase();
    });

    if (exists) {
        alert("This task already exists!");

        taskInput.value = '';
        taskDescription.value = '';

        return;
    }

    const data = {
        id: crypto.randomUUID(),
        title: title,
        description: description,
        status: "todo"
    };

    taskdata.push(data);

    saveTasks();

    todo.appendChild(createTask(data));

    updateCount();

    clearInputs();

    modal.classList.remove('active');
}

// 7. Clear input fields
function clearInputs() {
    taskInput.value = '';
    taskDescription.value = '';
}

// 8. Restore tasks from Local Storage
function loadTasks() {
    taskdata.forEach((task) => {
        const div = createTask(task);

        if (task.status === "in-progress") {
            progress.appendChild(div);
        } else if (task.status === "done") {
            done.appendChild(div);
        } else {
            todo.appendChild(div);
        }
    });

    updateCount();
}

// 9. Drag and drop functionality
function DragAndDrop(column) {

    column.addEventListener('dragenter', (event) => {
        event.preventDefault();
        column.classList.add('hover-in');
    });

    column.addEventListener('dragleave', (event) => {
        event.preventDefault();
        column.classList.remove('hover-in');
    });

    column.addEventListener('dragover', (event) => {
        event.preventDefault();
    });

    column.addEventListener('drop', (event) => {
        event.preventDefault();

        if (draggedItem) {
            column.appendChild(draggedItem);

            const currentTask = taskdata.find(
                (item) => item.id === draggedItem.dataset.taskId
            );

            if (currentTask) {
                currentTask.status = getStatus(column);
                saveTasks();
            }

            updateCount();
            draggedItem = null;
        }

        column.classList.remove('hover-in');
    });
}

// 10. Modal and button elements
const addTaskButton = document.getElementById('new-task');
const modal = document.querySelector('.modal.add-new-task');
const bg = document.querySelector('.modal.add-new-task .bg');

const taskInput = document.getElementById('task-name');
const taskDescription = document.getElementById('task-description');
const addTask = document.getElementById('add-task');

// 11. Open modal
function openModal() {
    modal.classList.add('active');
}

// 12. Close modal
function closeModal() {
    modal.classList.remove('active');
}

// 13. Event listeners
addTaskButton.addEventListener('click', openModal);
bg.addEventListener('click', closeModal);
addTask.addEventListener('click', addNewTask);

// 14. Initialize application
function init() {
    columns.forEach(DragAndDrop);
    loadTasks();
}

init();
