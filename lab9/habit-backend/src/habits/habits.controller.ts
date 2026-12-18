import { Controller, Get, Param } from '@nestjs/common';
import { HabitsService, HabitEntity } from './habits.service';

@Controller('habits')
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  @Get()
  getAllHabits(): HabitEntity[] {
    return this.habitsService.findAll();
  }

  @Get(':id')
  getHabitById(@Param('id') id: string): HabitEntity {
    return this.habitsService.findOne(id);
  }
}
