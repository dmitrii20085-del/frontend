export function HabitItem({ habit, onToggle, onDelete }) {
  return (
    <li
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        marginBottom: '8px',
        border: '1px solid #eee',
        borderRadius: '6px',
        backgroundColor: habit.completed ? '#e6ffed' : '#fff',
      }}
    >
      <span
        onClick={() => onToggle(habit.id)}
        style={{
          textDecoration: habit.completed ? 'line-through' : 'none',
          cursor: 'pointer',
          flex: 1,
        }}
      >
        {habit.completed ? '✅ ' : '⬜ '}
        {habit.title}
      </span>

      <button
        onClick={() => onDelete(habit.id)}
        style={{ marginLeft: '10px', color: 'red', cursor: 'pointer' }}
      >
        Удалить
      </button>
    </li>
  );
}
