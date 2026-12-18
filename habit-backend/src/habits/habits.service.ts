import {
  BadRequestException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import * as fs from 'fs';
import initSqlJs = require('sql.js');

export interface HabitEntity {
  id: string;
  title: string;
  targetMinutes: number;
  completed: boolean;
}

@Injectable()
export class HabitsService implements OnModuleInit {
  private db!: initSqlJs.Database;
  private readonly dbFile = 'habits.db';

  async onModuleInit() {
    const SQL = await initSqlJs();

    if (fs.existsSync(this.dbFile)) {
      const fileBuffer = fs.readFileSync(this.dbFile);
      this.db = new SQL.Database(fileBuffer);
    } else {
      this.db = new SQL.Database();
    }

    this.db.run(`
      CREATE TABLE IF NOT EXISTS habits (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        targetMinutes INTEGER NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0
      )
    `);

    const countRes = this.db.exec('SELECT COUNT(*) FROM habits');
    const count = Number(countRes[0]?.values[0]?.[0] ?? 0);

    if (count === 0) {
      this.db.run(
        'INSERT INTO habits (id, title, targetMinutes, completed) VALUES (?, ?, ?, ?)',
        ['1', 'Утренняя зарядка (из БД)', 15, 1]
      );
      this.db.run(
        'INSERT INTO habits (id, title, targetMinutes, completed) VALUES (?, ?, ?, ?)',
        ['2', 'Чтение технической литературы (из БД)', 30, 0]
      );
      this.saveToFile();
    }
  }

  private saveToFile() {
    const data = this.db.export();
    fs.writeFileSync(this.dbFile, Buffer.from(data));
  }

  // Чтение всех записей
  findAll(): HabitEntity[] {
    const res = this.db.exec(
      'SELECT id, title, targetMinutes, completed FROM habits'
    );
    if (!res.length) return [];

    return res[0].values.map((row) => ({
      id: String(row[0]),
      title: String(row[1]),
      targetMinutes: Number(row[2]),
      completed: Boolean(row[3]),
    }));
  }

  // Чтение одной записи
  findOne(id: string): HabitEntity {
    const stmt = this.db.prepare(
      'SELECT id, title, targetMinutes, completed FROM habits WHERE id = :id'
    );
    stmt.bind({ ':id': id });

    if (!stmt.step()) {
      stmt.free();
      throw new NotFoundException(`Привычка с id=${id} не найдена`);
    }

    const row = stmt.get();
    stmt.free();

    return {
      id: String(row[0]),
      title: String(row[1]),
      targetMinutes: Number(row[2]),
      completed: Boolean(row[3]),
    };
  }

  // Запись новой привычки в БД
  create(title: string, targetMinutes: number): HabitEntity {
    if (!title || !title.trim()) {
      throw new BadRequestException('Название привычки не может быть пустым');
    }
    if (typeof targetMinutes !== 'number' || targetMinutes <= 0) {
      throw new BadRequestException('Время должно быть положительным числом');
    }

    const newHabit: HabitEntity = {
      id: String(Date.now()),
      title: title.trim(),
      targetMinutes,
      completed: false,
    };

    this.db.run(
      'INSERT INTO habits (id, title, targetMinutes, completed) VALUES (?, ?, ?, ?)',
      [newHabit.id, newHabit.title, newHabit.targetMinutes, 0]
    );
    this.saveToFile();

    return newHabit;
  }

  // Обновление статуса выполнения в БД
  toggleCompleted(id: string): HabitEntity {
    const current = this.findOne(id);
    const nextCompleted = !current.completed;

    this.db.run('UPDATE habits SET completed = ? WHERE id = ?', [
      nextCompleted ? 1 : 0,
      id,
    ]);
    this.saveToFile();

    return { ...current, completed: nextCompleted };
  }

  // Удаление из БД
  remove(id: string): { deleted: boolean; id: string } {
    this.findOne(id);
    this.db.run('DELETE FROM habits WHERE id = ?', [id]);
    this.saveToFile();
    return { deleted: true, id };
  }
}
