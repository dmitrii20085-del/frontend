export type FilterType = 'all' | 'active' | 'completed';

export interface Habit {
    id: string;
    title: string;
    targetMinutes: number;
    completed: boolean;
}

export interface ApiTodoItem {
    id: number;
    todo?: string;
    title?: string;
    completed: boolean;
}
