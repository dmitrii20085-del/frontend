import { useHabitStore } from '../store/useHabitStore';
import { HabitItem } from './HabitItem';

export function HabitList() {
  const habits = useHabitStore((state) => state.habits);
  const filter = useHabitStore((state) => state.filter);
  const toggleHabit = useHabitStore((state) => state.toggleHabit);
  const deleteHabit = useHabitStore((state) => state.deleteHabit);

  const filteredHabits = habits.filter((habit) => {
    if (filter === 'active') return !habit.completed;
    if (filter === 'completed') return habit.completed;
    return true;
  });

  if (habits.length === 0) {
    return <p style={{ color: '#777' }}>Список привычек пока пуст. Добавьте первую!</p>;
  }

  if (filteredHabits.length === 0) {
    return <p style={{ color: '#777' }}>Нет привычек под выбранный фильтр.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {filteredHabits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
        />
      ))}
    </ul>
  );
}
