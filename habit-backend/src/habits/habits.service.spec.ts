import { BadRequestException, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import { HabitsService } from './habits.service';

describe('HabitsService (Unit-тесты бэкенда)', () => {
  let service: HabitsService;

  beforeEach(async () => {
    if (fs.existsSync('habits.db')) {
      fs.unlinkSync('habits.db');
    }
    service = new HabitsService();
    await service.onModuleInit();
  });

  afterAll(() => {
    if (fs.existsSync('habits.db')) {
      fs.unlinkSync('habits.db');
    }
  });

  test('создаёт новую привычку в БД и возвращает её', () => {
    const created = service.create('Вечерняя растяжка', 20);
    expect(created.title).toBe('Вечерняя растяжка');
    expect(created.targetMinutes).toBe(20);
    expect(created.completed).toBe(false);
    expect(service.findAll()).toHaveLength(3);
  });

  test('переключает статус выполнения привычки в БД', () => {
    const created = service.create('Медитация', 10);
    const toggled = service.toggleCompleted(created.id);
    expect(toggled.completed).toBe(true);
    expect(service.findOne(created.id).completed).toBe(true);
  });

  test('выбрасывает BadRequestException при пустом названии или неверном времени', () => {
    expect(() => service.create('   ', 15)).toThrow(BadRequestException);
    expect(() => service.create('Бег', -5)).toThrow(BadRequestException);
  });

  test('выбрасывает NotFoundException при обновлении несуществующего ID', () => {
    expect(() => service.toggleCompleted('999999')).toThrow(NotFoundException);
  });
});
