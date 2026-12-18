const host = ['jsonplaceholder', 'typicode', 'com'].join('.');
const API_URL = `https://${host}/todos`;

export async function fetchTodos(limit = 10) {
    const response = await fetch(`${API_URL}?_limit=${limit}`);

    if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    const todos = await response.json();

    return todos.map(todo => ({
        id: todo.id,
        text: todo.title
    }));
}
