import { FilterType, Habit } from '../types/habit';

// 1. Валидация данных формы
export function validateHabitInput(
    title: string,
    minutesInput: string
): { valid: boolean; error: string | null; parsedMinutes: number } {
    if (!title.trim()) {
        return { valid: false, error: 'Введите название привычки', parsedMinutes: 0 };
    }

    const parsedMinutes = Number(minutesInput);
    if (!minutesInput.trim() || Number.isNaN(parsedMinutes) || parsedMinutes <= 0) {
        return {
            valid: false,
            error: 'Укажите корректное время в минутах (число > 0)',
            parsedMinutes: 0,
        };
    }

    return { valid: true, error: null, parsedMinutes };
}

// 2. Подсчёт статистики (выполненные привычки и сумма минут)
export function calculateHabitStats(habits: Habit[]): {
    totalCount: number;
    completedCount: number;
    completedMinutes: number;
} {
    const completedHabits = habits.filter((h) => h.completed);
    const completedMinutes = completedHabits.reduce(
        (sum, h) => sum + h.targetMinutes,
        0
    );

    return {
        totalCount: habits.length,
        completedCount: completedHabits.length,
        completedMinutes,
    };
}

// 3. Фильтрация списка привычек
export function filterHabits(habits: Habit[], filter: FilterType): Habit[] {
    return habits.filter((habit) => {
        if (filter === 'active') return !habit.completed;
        if (filter === 'completed') return habit.completed;
        return true;
    });
}
