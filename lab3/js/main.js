import { fetchTodos } from './api.js';
import { setTasks, addTaskItem, deleteTaskItem, filterTasks } from './state.js';
import { renderTasks, setStatus } from './ui.js';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const searchInput = document.getElementById('searchInput');

function updateList() {
    const visibleTasks = filterTasks(searchInput.value);
    renderTasks(visibleTasks, handleDeleteTask);
}

function handleAddTask() {
    const text = taskInput.value.trim();

    if (text === '') {
        alert('Введите задачу!');
        return;
    }

    addTaskItem(text);
    taskInput.value = '';
    updateList();
}

function handleDeleteTask(id) {
    deleteTaskItem(id);
    updateList();
}

addBtn.addEventListener('click', handleAddTask);
searchInput.addEventListener('input', updateList);

async function init() {
    setStatus('Загрузка задач...');
    try {
        const todos = await fetchTodos(10);
        setTasks(todos);
        setStatus('');
        updateList();
    } catch (error) {
        setStatus('Не удалось загрузить задачи с сервера.', true);
        console.error(error);
    }
}

init();
