import { useHabitStore } from '../store/useHabitStore';
import { FilterType } from '../types/habit';

const filterLabels: Record<FilterType, string> = {
  all: 'Все привычки',
  active: 'Только активные',
  completed: 'Только выполненные',
};

export function Header() {
  const habits = useHabitStore((state) => state.habits);
  const filter = useHabitStore((state) => state.filter);

  const completedCount = habits.filter((h) => h.completed).length;

  return (
    <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
      <h1>Трекер привычек</h1>
      <p>
        Выполнено сегодня: <strong>{completedCount}</strong> из <strong>{habits.length}</strong>
      </p>
      <p style={{ fontSize: '14px', color: '#555' }}>
        Текущий фильтр: <strong>{filterLabels[filter]}</strong>
      </p>
    </header>
  );
}
