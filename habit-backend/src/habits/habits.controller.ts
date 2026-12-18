import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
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

  @Post()
  createHabit(
    @Body() body: { title: string; targetMinutes: number }
  ): HabitEntity {
    return this.habitsService.create(body.title, body.targetMinutes);
  }

  @Patch(':id/toggle')
  toggleHabit(@Param('id') id: string): HabitEntity {
    return this.habitsService.toggleCompleted(id);
  }

  @Delete(':id')
  deleteHabit(@Param('id') id: string): { deleted: boolean; id: string } {
    return this.habitsService.remove(id);
  }
}
