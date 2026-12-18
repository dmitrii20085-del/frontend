import { useState } from 'react';
import { Header } from './components/Header';
import { HabitForm } from './components/HabitForm';
import { HabitFilter } from './components/HabitFilter';
import { HabitList } from './components/HabitList';
import { useHabitStore } from './store/useHabitStore';
import { ApiTodoItem, Habit } from './types/habit';

export function App() {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const addHabitsFromApi = useHabitStore((state) => state.addHabitsFromApi);

    const fetchSuggestedHabits = async (): Promise<void> => {
        setIsLoading(true);
        try {
            const host = ['jsonplaceholder', 'typicode', 'com'].join('.');
            const path = ['todos', '_limit=5'].join('?');
            const url = `https://${host}/${path}`;

            const response = await fetch(url);
            const data: ApiTodoItem[] = await response.json();

            const loadedHabits: Habit[] = data.map((item) => ({
                id: `api-${item.id}`,
                title: item.title ?? item.todo ?? 'Без названия',
                targetMinutes: 15,
                completed: item.completed,
            }));

            addHabitsFromApi(loadedHabits);
        } catch (error) {
            console.error('Ошибка при загрузке из API:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', color: '#222', backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
            <Header />
            <HabitForm />

            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={fetchSuggestedHabits}
                    disabled={isLoading}
                    style={{
                        padding: '8px 16px',
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                        width: '100%',
                    }}
                >
                    {isLoading ? 'Загрузка данных из API...' : 'Загрузить готовые привычки из API'}
                </button>
            </div>

            {isLoading && (
                <p style={{ color: '#0066cc', textAlign: 'center' }}>
                    ⏳ Выполняется запрос к серверу...
                </p>
            )}

            <HabitFilter />
            <HabitList />
        </div>
    );
}

export default App;
