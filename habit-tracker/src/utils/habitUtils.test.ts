import {
  validateHabitInput,
  calculateHabitStats,
  filterHabits,
} from './habitUtils';
import { Habit } from '../types/habit';

describe('Unit-тесты нового функционала фронтенда', () => {
  const sampleHabits: Habit[] = [
    { id: '1', title: 'Зарядка', targetMinutes: 15, completed: true },
    { id: '2', title: 'Чтение', targetMinutes: 30, completed: false },
  ];

  test('корректно считает статистику и процент выполнения (50%)', () => {
    const stats = calculateHabitStats(sampleHabits);
    expect(stats).toEqual({
      totalCount: 2,
      completedCount: 1,
      completedMinutes: 15,
      progressPercent: 50,
    });
  });

  test('возвращает 0% прогресса для пустого списка', () => {
    expect(calculateHabitStats([]).progressPercent).toBe(0);
  });

  test('валидирует корректный и некорректный ввод формы', () => {
    expect(validateHabitInput('Бег', '20').valid).toBe(true);
    expect(validateHabitInput('', '20').valid).toBe(false);
    expect(validateHabitInput('Бег', '0').valid).toBe(false);
  });

  test('фильтрует активные и выполненные привычки', () => {
    expect(filterHabits(sampleHabits, 'active')).toHaveLength(1);
    expect(filterHabits(sampleHabits, 'completed')).toHaveLength(1);
  });
});
