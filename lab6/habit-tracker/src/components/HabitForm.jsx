import { useState } from 'react';
import { useHabitStore } from '../store/useHabitStore';

export function HabitForm() {
  const [title, setTitle] = useState('');
  const addHabit = useHabitStore((state) => state.addHabit);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addHabit(title.trim());
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Например: Выпить 2 литра воды"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ flex: 1, padding: '8px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Добавить
      </button>
    </form>
  );
}
