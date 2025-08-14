document.addEventListener('DOMContentLoaded', () => {
    // --- DOM ELEMENT REFERENCES ---
    const projectTitle = document.getElementById('project-title');
    const projectSelect = document.getElementById('project-select');
    const todoList = document.getElementById('todo-list');
    const showTaskFormBtn = document.getElementById('show-task-form-btn');
    const taskFormContainer = document.getElementById('task-form-container');
    const taskForm = document.getElementById('task-form');
    const cancelBtn = document.getElementById('cancel-btn');
    const taskTextInput = document.getElementById('task-text-input');
    const taskDescInput = document.getElementById('task-desc-input');
    const prioritySelect = document.getElementById('priority-select');

    // --- STATE MANAGEMENT (In-Memory) ---
    let state = {
        projects: {
            "Inbox": [
                { text: 'Welcome to your to-do list!', description: 'You can add more tasks.', priority: 4, completed: false },
                { text: 'Click a task to complete it', description: '', priority: 2, completed: true },
            ],
            "Work": [],
            "Study": []
        },
        currentProject: "Inbox"
    };

    // --- RENDER FUNCTIONS ---
    function renderTasks() {
        todoList.innerHTML = '';
        projectTitle.textContent = state.currentProject;
        const tasks = state.projects[state.currentProject] || [];

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = `task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`;
            
            li.onclick = () => {
                task.completed = !task.completed;
                renderTasks();
            };

            li.innerHTML = `
                <div class="task-checkbox"></div>
                <div class="task-details">
                    <div class="task-text">${task.text}</div>
                    ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
                </div>
            `;
            todoList.appendChild(li);
        });
    }

    function renderProjects() {
        projectSelect.innerHTML = '';
        for (const projectName in state.projects) {
            const option = document.createElement('option');
            option.value = projectName;
            option.textContent = projectName;
            projectSelect.appendChild(option);
        }
        projectSelect.value = state.currentProject;
    }

    function renderAll() {
        renderProjects();
        renderTasks();
    }

    // --- EVENT HANDLERS ---
    function handleShowTaskForm() {
        showTaskFormBtn.classList.add('hidden');
        taskFormContainer.classList.remove('hidden');
        taskTextInput.focus();
    }

    function handleHideTaskForm() {
        taskForm.reset();
        taskFormContainer.classList.add('hidden');
        showTaskFormBtn.classList.remove('hidden');
    }

    function handleAddTaskFormSubmit(event) {
        event.preventDefault();
        const newTask = {
            text: taskTextInput.value,
            description: taskDescInput.value,
            priority: parseInt(prioritySelect.value),
            completed: false
        };
        state.projects[state.currentProject].push(newTask);
        renderTasks();
        handleHideTaskForm();
    }

    function handleProjectChange() {
        state.currentProject = projectSelect.value;
        renderAll();
    }

    // --- INITIALIZATION ---
    showTaskFormBtn.addEventListener('click', handleShowTaskForm);
    cancelBtn.addEventListener('click', handleHideTaskForm);
    taskForm.addEventListener('submit', handleAddTaskFormSubmit);
    projectSelect.addEventListener('change', handleProjectChange);

    renderAll();
});