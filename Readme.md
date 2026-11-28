# Kanban Task Management Board

A simple and interactive Kanban Board built using HTML, CSS, and Vanilla JavaScript. It helps users organize tasks into different stages of progress using a drag-and-drop interface.

## Features

- **Add Tasks:** Create tasks with a title and description.
- **Task Validation:** Prevents empty fields and duplicate task titles.
- **Drag and Drop:** Move tasks between different status columns.
- **Three Task Stages:**
  - To Do
  - In Progress
  - Done
- **Delete Tasks:** Remove tasks from the board.
- **Local Storage:** Automatically saves tasks in the browser so they remain available after refreshing the page.
- **Dynamic Task Counter:** Displays the number of tasks in each column.
- **Unique Task IDs:** Each task is assigned a unique ID for identification and status management.

## Technologies Used

- HTML5 – Application structure
- CSS3 – Styling and layout
- JavaScript (Vanilla JS) – Application functionality and DOM manipulation
- Browser Local Storage – Persistent task storage
- HTML Drag and Drop API – Moving tasks between columns

## Project Structure

```text
kanban-board/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd kanban-board
```

### 3. Run the application

Open `index.html` in your browser.

You can also use the Live Server extension in Visual Studio Code.

## How to Use

1. Click the **New Task** button to open the task creation modal.
2. Enter a task title and description.
3. Click **Add Task** to create the task.
4. Drag and drop tasks between To Do, In Progress, and Done.
5. Click **Delete** to remove a task.
6. Refresh the browser to verify that your tasks are retained.

## Data Persistence

The application uses the browser's Local Storage API to store task information.

Tasks are converted into JSON using `JSON.stringify()` before saving and retrieved using `JSON.parse()` when the application loads.

Each task contains:

- `id` – Unique task identifier
- `title` – Task title
- `description` – Task description
- `status` – Current task status

## Learning Outcomes

Through this project, I practised:

- DOM manipulation and dynamic element creation.
- JavaScript array methods such as `map()`, `filter()`, `find()`, and `some()`.
- Event handling.
- Drag-and-drop functionality.
- Working with Local Storage.
- JSON data serialization and parsing.
- Managing application state across page reloads.

---

**Built with HTML, CSS, and Vanilla JavaScript.**







