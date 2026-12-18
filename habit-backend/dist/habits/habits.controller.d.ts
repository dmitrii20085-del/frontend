import { HabitsService, HabitEntity } from './habits.service';
export declare class HabitsController {
    private readonly habitsService;
    constructor(habitsService: HabitsService);
    getAllHabits(): HabitEntity[];
    getHabitById(id: string): HabitEntity;
}
