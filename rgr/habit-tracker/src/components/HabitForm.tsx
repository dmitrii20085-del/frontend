import { useState, ChangeEvent, FormEvent } from 'react';
import { useHabitStore } from '../store/useHabitStore';
import { validateHabitInput } from '../utils/habitUtils';

export function HabitForm() {
  const [title, setTitle] = useState<string>('');
  const [minutesInput, setMinutesInput] = useState<string>('15');
  const [error, setError] = useState<string | null>(null);

  const addHabit = useHabitStore((state) => state.addHabit);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateHabitInput(title, minutesInput);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError(null);
    await addHabit(title.trim(), validation.parsedMinutes);
    setTitle('');
    setMinutesInput('15');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        <input
          type="text"
          placeholder="Новая привычка..."
          value={title}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
          style={{ flex: 2, padding: '8px' }}
        />
        <input
          type="number"
          placeholder="Мин."
          value={minutesInput}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setMinutesInput(e.target.value)}
          style={{ width: '75px', padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Добавить
        </button>
      </div>
      {error && <p style={{ color: 'red', fontSize: '13px', margin: 0 }}>{error}</p>}
    </form>
  );
}
