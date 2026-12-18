import { create } from 'zustand';
import { FilterType, Habit } from '../types/habit';

interface HabitState {
    habits: Habit[];
    filter: FilterType;
    setFilter: (newFilter: FilterType) => void;
    addHabit: (title: string, targetMinutes: number) => void;
    addHabitsFromApi: (loadedHabits: Habit[]) => void;
    toggleHabit: (id: string) => void;
    deleteHabit: (id: string) => void;
}

export const useHabitStore = create<HabitState>((set) => ({
    habits: [],
    filter: 'all',

    setFilter: (newFilter) => set({ filter: newFilter }),

    addHabit: (title, targetMinutes) =>
        set((state) => ({
            habits: [
                ...state.habits,
                {
                    id: String(Date.now()),
                    title,
                    targetMinutes,
                    completed: false,
                },
            ],
        })),

    addHabitsFromApi: (loadedHabits) =>
        set((state) => {
            const existingIds = new Set(state.habits.map((h) => h.id));
            const uniqueNew = loadedHabits.filter((h) => !existingIds.has(h.id));
            return { habits: [...state.habits, ...uniqueNew] };
        }),

    toggleHabit: (id) =>
        set((state) => ({
            habits: state.habits.map((habit) =>
                habit.id === id ? { ...habit, completed: !habit.completed } : habit
            ),
        })),

    deleteHabit: (id) =>
        set((state) => ({
            habits: state.habits.filter((habit) => habit.id !== id),
        })),
}));
