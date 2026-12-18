import { useState } from 'react';
import { Header } from './components/Header';
import { HabitForm } from './components/HabitForm';
import { HabitList } from './components/HabitList';

export function App() {
    const [habits, setHabits] = useState([
        { id: 1, title: 'Сделать утреннюю зарядку', completed: true },
        { id: 2, title: 'Прочитать 20 страниц книги', completed: false },
    ]);

    const addHabit = (title) => {
        const newHabit = {
            id: Date.now(),
            title,
            completed: false,
        };
        setHabits([...habits, newHabit]);
    };

    const toggleHabit = (id) => {
        setHabits(
            habits.map((habit) =>
                habit.id === id ? { ...habit, completed: !habit.completed } : habit
            )
        );
    };

    const deleteHabit = (id) => {
        setHabits(habits.filter((habit) => habit.id !== id));
    };

    const completedCount = habits.filter((h) => h.completed).length;

    return (
        <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', color: '#222', backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
            <Header totalCount={habits.length} completedCount={completedCount} />
            <HabitForm onAddHabit={addHabit} />
            <HabitList
                habits={habits}
                onToggle={toggleHabit}
                onDelete={deleteHabit}
            />
        </div>
    );
}

export default App;
