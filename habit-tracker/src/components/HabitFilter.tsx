import { useHabitStore } from '../store/useHabitStore';
import { FilterType } from '../types/habit';

interface FilterButton {
    id: FilterType;
    label: string;
}

const buttons: FilterButton[] = [
    { id: 'all', label: 'Все' },
    { id: 'active', label: 'Активные' },
    { id: 'completed', label: 'Выполненные' },
];

export function HabitFilter() {
    const filter = useHabitStore((state) => state.filter);
    const setFilter = useHabitStore((state) => state.setFilter);

    return (
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            {buttons.map((btn) => (
                <button
                    key={btn.id}
                    onClick={() => setFilter(btn.id)}
                    style={{
                        flex: 1,
                        padding: '6px 10px',
                        cursor: 'pointer',
                        fontWeight: filter === btn.id ? 'bold' : 'normal',
                        backgroundColor: filter === btn.id ? '#0066cc' : '#f0f0f0',
                        color: filter === btn.id ? '#fff' : '#222',
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                    }}
                >
                    {btn.label}
                </button>
            ))}
        </div>
    );
}
