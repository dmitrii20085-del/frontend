import { useState, ChangeEvent, FormEvent } from 'react';
import { useHabitStore } from '../store/useHabitStore';

export function HabitForm() {
  const [title, setTitle] = useState<string>('');
  const [minutesInput, setMinutesInput] = useState<string>('15');
  const [error, setError] = useState<string | null>(null);

  const addHabit = useHabitStore((state) => state.addHabit);

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleMinutesChange = (e: ChangeEvent<HTMLInputElement>) => {
    setMinutesInput(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Введите название привычки');
      return;
    }

    const parsedMinutes = Number(minutesInput);
    if (!minutesInput.trim() || Number.isNaN(parsedMinutes) || parsedMinutes <= 0) {
      setError('Укажите корректное время в минутах (число > 0)');
      return;
    }

    setError(null);
    addHabit(title.trim(), parsedMinutes);
    setTitle('');
    setMinutesInput('15');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        <input
          type="text"
          placeholder="Например: Чтение книги"
          value={title}
          onChange={handleTitleChange}
          style={{ flex: 2, padding: '8px' }}
        />
        <input
          type="number"
          placeholder="Мин."
          value={minutesInput}
          onChange={handleMinutesChange}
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
