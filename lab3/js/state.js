let tasks = [];

export function setTasks(initialTasks) {
    tasks = initialTasks;
}

export function addTaskItem(text) {
    const newTask = {
        id: Date.now(),
        text: text
    };
    tasks.push(newTask);
}

export function deleteTaskItem(id) {
    tasks = tasks.filter(task => task.id !== id);
}

export function filterTasks(searchText) {
    const query = searchText.toLowerCase();
    return tasks.filter(task =>
        task.text.toLowerCase().includes(query)
    );
}
