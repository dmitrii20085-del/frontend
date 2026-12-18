import {
    validateHabitInput,
    calculateHabitStats,
    filterHabits,
} from './habitUtils';
import { Habit } from '../types/habit';

describe('validateHabitInput (проверка ввода формы)', () => {
    test('возвращает valid: true для корректных данных', () => {
        const result = validateHabitInput('Чтение книги', '25');
        expect(result).toEqual({
            valid: true,
            error: null,
            parsedMinutes: 25,
        });
    });

    test('возвращает ошибку при пустом названии или пробелах', () => {
        const result = validateHabitInput('   ', '15');
        expect(result.valid).toBe(false);
        expect(result.error).toBe('Введите название привычки');
    });

    test('возвращает ошибку при отрицательном или нулевом времени', () => {
        expect(validateHabitInput('Бег', '0').valid).toBe(false);
        expect(validateHabitInput('Бег', '-10').valid).toBe(false);
    });

    test('возвращает ошибку, если в поле минут введено не число или пусто', () => {
        expect(validateHabitInput('Йога', 'abc').valid).toBe(false);
        expect(validateHabitInput('Йога', '').valid).toBe(false);
    });
});

describe('calculateHabitStats (подсчёт статистики и суммы минут)', () => {
    const sampleHabits: Habit[] = [
        { id: '1', title: 'Зарядка', targetMinutes: 15, completed: true },
        { id: '2', title: 'Чтение', targetMinutes: 30, completed: false },
        { id: '3', title: 'Медитация', targetMinutes: 10, completed: true },
    ];

    test('корректно считает общее количество, выполненные и сумму минут', () => {
        const stats = calculateHabitStats(sampleHabits);
        expect(stats).toEqual({
            totalCount: 3,
            completedCount: 2,
            completedMinutes: 25,
        });
    });

    test('корректно работает на пустом массиве привычек', () => {
        const stats = calculateHabitStats([]);
        expect(stats).toEqual({
            totalCount: 0,
            completedCount: 0,
            completedMinutes: 0,
        });
    });
});

describe('filterHabits (фильтрация списка)', () => {
    const sampleHabits: Habit[] = [
        { id: '1', title: 'Зарядка', targetMinutes: 15, completed: true },
        { id: '2', title: 'Чтение', targetMinutes: 30, completed: false },
    ];

    test('возвращает все привычки при фильтре "all"', () => {
        expect(filterHabits(sampleHabits, 'all')).toHaveLength(2);
    });

    test('возвращает только невыполненные при фильтре "active"', () => {
        const active = filterHabits(sampleHabits, 'active');
        expect(active).toHaveLength(1);
        expect(active[0].id).toBe('2');
    });

    test('возвращает только выполненные при фильтре "completed"', () => {
        const completed = filterHabits(sampleHabits, 'completed');
        expect(completed).toHaveLength(1);
        expect(completed[0].id).toBe('1');
    });

    test('возвращает пустой массив, если передан пустой список', () => {
        expect(filterHabits([], 'active')).toEqual([]);
    });
});
