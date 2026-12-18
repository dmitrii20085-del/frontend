import { create } from 'zustand';
import { FilterType, Habit } from '../types/habit';

const API_URL = `http://${['localhost', '3000'].join(':')}/habits`;

interface HabitState {
  habits: Habit[];
  filter: FilterType;
  isLoading: boolean;
  setFilter: (newFilter: FilterType) => void;
  fetchHabits: () => Promise<void>;
  addHabit: (title: string, targetMinutes: number) => Promise<void>;
  toggleHabit: (id: string) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
}

export const useHabitStore = create<HabitState>((set) => ({
  habits: [],
  filter: 'all',
  isLoading: false,

  setFilter: (newFilter) => set({ filter: newFilter }),

  fetchHabits: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch(API_URL);
      const data: Habit[] = await response.json();
      set({ habits: data });
    } finally {
      set({ isLoading: false });
    }
  },

  addHabit: async (title, targetMinutes) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, targetMinutes }),
    });
    const created: Habit = await response.json();
    set((state) => ({ habits: [...state.habits, created] }));
  },

  toggleHabit: async (id) => {
    const response = await fetch(`${API_URL}/${id}/toggle`, {
      method: 'PATCH',
    });
    const updated: Habit = await response.json();
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? updated : h)),
    }));
  },

  deleteHabit: async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    set((state) => ({
      habits: state.habits.filter((h) => h.id !== id),
    }));
  },
}));
