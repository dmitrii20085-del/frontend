import { OnModuleInit } from '@nestjs/common';
export interface HabitEntity {
    id: string;
    title: string;
    targetMinutes: number;
    completed: boolean;
}
export declare class HabitsService implements OnModuleInit {
    private db;
    private readonly dbFile;
    onModuleInit(): Promise<void>;
    private saveToFile;
    findAll(): HabitEntity[];
    findOne(id: string): HabitEntity;
}
