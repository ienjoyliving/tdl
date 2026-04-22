const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const addTaskBtn = document.getElementById('addTaskBtn');
const searchInput = document.getElementById('searchInput');
const statusFilterSelect = document.getElementById('statusFilter');
const priorityFilterSelect = document.getElementById('priorityFilter');
const taskList = document.getElementById('taskList');

let tasks = [];

function loadTasks() {
    const stored = localStorage.getItem('tasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
    taskList.innerHTML = '';
    const searchTerm = searchInput.value.toLowerCase();
    const statusFilter = statusFilterSelect.value;
    const priorityFilter = priorityFilterSelect.value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.text.toLowerCase().includes(searchTerm);
        const matchesStatus = statusFilter === 'all' ||
            (statusFilter === 'active' && !task.completed) ||
            (statusFilter === 'completed' && task.completed);
        const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
        return matchesSearch && matchesStatus && matchesPriority;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            saveTasks();
            render();
        });

        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.completed) span.classList.add('done');

        const prioritySpan = document.createElement('span');
        prioritySpan.textContent = ` (${task.priority})`;

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => {
            const newText = prompt('Edit task:', task.text);
            if (newText !== null && newText.trim() !== '') {
                task.text = newText.trim();
                saveTasks();
                render();
            }
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            render();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(prioritySpan);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

loadTasks();
render();

addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text === '') return;
    const priority = prioritySelect.value;
    const newTask = {
        id: Date.now(),
        text,
        completed: false,
        priority
    };
    tasks.push(newTask);
    saveTasks();
    render();
    taskInput.value = '';
});

searchInput.addEventListener('input', render);
statusFilterSelect.addEventListener('change', render);
priorityFilterSelect.addEventListener('change', render);