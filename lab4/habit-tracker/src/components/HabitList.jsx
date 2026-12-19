import { HabitItem } from './HabitItem';

export function HabitList({ habits, onToggle, onDelete }) {
  if (habits.length === 0) {
    return <p style={{ color: '#777' }}>Список привычек пока пуст. Добавьте первую!</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
