import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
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
      this.db.run(
        'INSERT INTO habits (id, title, targetMinutes, completed) VALUES (?, ?, ?, ?)',
        ['3', 'Прогулка на свежем воздухе (из БД)', 40, 0]
      );
      this.saveToFile();
    }
  }

  private saveToFile() {
    const data = this.db.export();
    fs.writeFileSync(this.dbFile, Buffer.from(data));
  }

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

  findOne(id: string): HabitEntity {
    const stmt = this.db.prepare(
      'SELECT id, title, targetMinutes, completed FROM habits WHERE id = :id'
    );
    stmt.bind({ ':id': id });

    if (!stmt.step()) {
      stmt.free();
      throw new NotFoundException(`Привычка с id=${id} не найдена в БД`);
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
}
