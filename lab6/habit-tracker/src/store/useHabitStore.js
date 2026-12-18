import { create } from 'zustand';

export const useHabitStore = create((set) => ({
    habits: [],
    filter: 'all', // 'all' | 'active' | 'completed'

    // Изменение фильтра
    setFilter: (newFilter) => set({ filter: newFilter }),

    // Добавление одной привычки
    addHabit: (title) =>
        set((state) => ({
            habits: [
                ...state.habits,
                { id: Date.now(), title, completed: false },
            ],
        })),

    // Добавление массива привычек из API без дубликатов
    addHabitsFromApi: (loadedHabits) =>
        set((state) => {
            const existingIds = new Set(state.habits.map((h) => h.id));
            const uniqueNew = loadedHabits.filter((h) => !existingIds.has(h.id));
            return { habits: [...state.habits, ...uniqueNew] };
        }),

    // Переключение статуса выполнения
    toggleHabit: (id) =>
        set((state) => ({
            habits: state.habits.map((habit) =>
                habit.id === id ? { ...habit, completed: !habit.completed } : habit
            ),
        })),

    // Удаление привычки
    deleteHabit: (id) =>
        set((state) => ({
            habits: state.habits.filter((habit) => habit.id !== id),
        })),
}));
