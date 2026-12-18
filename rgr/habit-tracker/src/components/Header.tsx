import { useHabitStore } from '../store/useHabitStore';
import { FilterType } from '../types/habit';
import { calculateHabitStats } from '../utils/habitUtils';

const filterLabels: Record<FilterType, string> = {
  all: 'Все привычки',
  active: 'Только активные',
  completed: 'Только выполненные',
};

export function Header() {
  const habits = useHabitStore((state) => state.habits);
  const filter = useHabitStore((state) => state.filter);
  const stats = calculateHabitStats(habits);

  return (
    <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
      <h1>Трекер привычек</h1>
      <p>
        Выполнено сегодня: <strong>{stats.completedCount}</strong> из{' '}
        <strong>{stats.totalCount}</strong> ({stats.progressPercent}% | {stats.completedMinutes} мин.)
      </p>
      <div style={{ width: '100%', height: '8px', backgroundColor: '#eee', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' }}>
        <div
          data-testid="progress-bar"
          style={{
            width: `${stats.progressPercent}%`,
            height: '100%',
            backgroundColor: '#28a745',
            transition: 'width 0.2s',
          }}
        />
      </div>
      <p style={{ fontSize: '14px', color: '#555', margin: 0 }}>
        Текущий фильтр: <strong>{filterLabels[filter]}</strong>
      </p>
    </header>
  );
}
