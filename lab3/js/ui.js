const taskList = document.getElementById('taskList');
const statusText = document.getElementById('statusText');

export function renderTasks(tasksToRender, onDelete) {
    taskList.innerHTML = '';

    tasksToRender.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.addEventListener('click', () => onDelete(task.id));

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

export function setStatus(message, isError = false) {
    statusText.textContent = message;
    statusText.className = isError ? 'status-text error' : 'status-text';
}
