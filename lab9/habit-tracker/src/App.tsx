import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HabitForm } from './components/HabitForm';
import { HabitFilter } from './components/HabitFilter';
import { HabitList } from './components/HabitList';
import { useHabitStore } from './store/useHabitStore';
import { Habit } from './types/habit';

export function App() {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [searchId, setSearchId] = useState<string>('1');
    const [foundHabit, setFoundHabit] = useState<Habit | null>(null);
    const [searchError, setSearchError] = useState<string | null>(null);

    const addHabitsFromApi = useHabitStore((state) => state.addHabitsFromApi);

    const apiBase = `http://${['localhost', '3000'].join(':')}/habits`;

    // GET /habits — загрузка списка записей из БД через NestJS
    const fetchHabitsFromNest = async (): Promise<void> => {
        setIsLoading(true);
        try {
            const response = await fetch(apiBase);
            const data: Habit[] = await response.json();
            addHabitsFromApi(data);
        } catch (error) {
            console.error('Ошибка при загрузке из NestJS:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // GET /habits/:id — получение одной записи по ID из БД через NestJS
    const fetchHabitById = async (): Promise<void> => {
        if (!searchId.trim()) return;
        setSearchError(null);
        setFoundHabit(null);
        try {
            const response = await fetch(`${apiBase}/${searchId.trim()}`);
            if (!response.ok) {
                setSearchError(`Запись с ID "${searchId}" не найдена в БД`);
                return;
            }
            const data: Habit = await response.json();
            setFoundHabit(data);
        } catch (error) {
            setSearchError('Ошибка соединения с сервером NestJS');
        }
    };

    useEffect(() => {
        fetchHabitsFromNest();
    }, []);

    return (
        <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', color: '#222', backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
            <Header />
            <HabitForm />

            <div style={{ marginBottom: '16px' }}>
                <button
                    onClick={fetchHabitsFromNest}
                    disabled={isLoading}
                    style={{
                        padding: '8px 16px',
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                        width: '100%',
                    }}
                >
                    {isLoading ? 'Загрузка из БД...' : 'Обновить список из NestJS (GET /habits)'}
                </button>
            </div>

            {/* Блок проверки GET /habits/:id */}
            <div style={{ padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '6px', marginBottom: '16px', border: '1px solid #ddd' }}>
                <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
                    Поиск записи по ID (GET /habits/:id):
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                        type="text"
                        placeholder="Введите ID (1, 2 или 3)"
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                        style={{ flex: 1, padding: '6px' }}
                    />
                    <button onClick={fetchHabitById} style={{ padding: '6px 12px', cursor: 'pointer' }}>
                        Найти
                    </button>
                </div>
                {foundHabit && (
                    <p style={{ margin: '8px 0 0', fontSize: '14px', color: '#155724' }}>
                        Найдено в БД: <strong>{foundHabit.title}</strong> ({foundHabit.targetMinutes} мин.)
                    </p>
                )}
                {searchError && (
                    <p style={{ margin: '8px 0 0', fontSize: '14px', color: 'red' }}>
                        {searchError}
                    </p>
                )}
            </div>

            <HabitFilter />
            <HabitList />
        </div>
    );
}

export default App;
