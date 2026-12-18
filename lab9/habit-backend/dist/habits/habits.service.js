"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HabitsService = void 0;
const common_1 = require("@nestjs/common");
const fs = require("fs");
const initSqlJs = require("sql.js");
let HabitsService = class HabitsService {
    constructor() {
        this.dbFile = 'habits.db';
    }
    async onModuleInit() {
        const SQL = await initSqlJs();
        if (fs.existsSync(this.dbFile)) {
            const fileBuffer = fs.readFileSync(this.dbFile);
            this.db = new SQL.Database(fileBuffer);
        }
        else {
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
            this.db.run('INSERT INTO habits (id, title, targetMinutes, completed) VALUES (?, ?, ?, ?)', ['1', 'Утренняя зарядка (из БД)', 15, 1]);
            this.db.run('INSERT INTO habits (id, title, targetMinutes, completed) VALUES (?, ?, ?, ?)', ['2', 'Чтение технической литературы (из БД)', 30, 0]);
            this.db.run('INSERT INTO habits (id, title, targetMinutes, completed) VALUES (?, ?, ?, ?)', ['3', 'Прогулка на свежем воздухе (из БД)', 40, 0]);
            this.saveToFile();
        }
    }
    saveToFile() {
        const data = this.db.export();
        fs.writeFileSync(this.dbFile, Buffer.from(data));
    }
    findAll() {
        const res = this.db.exec('SELECT id, title, targetMinutes, completed FROM habits');
        if (!res.length)
            return [];
        return res[0].values.map((row) => ({
            id: String(row[0]),
            title: String(row[1]),
            targetMinutes: Number(row[2]),
            completed: Boolean(row[3]),
        }));
    }
    findOne(id) {
        const stmt = this.db.prepare('SELECT id, title, targetMinutes, completed FROM habits WHERE id = :id');
        stmt.bind({ ':id': id });
        if (!stmt.step()) {
            stmt.free();
            throw new common_1.NotFoundException(`Привычка с id=${id} не найдена в БД`);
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
};
exports.HabitsService = HabitsService;
exports.HabitsService = HabitsService = __decorate([
    (0, common_1.Injectable)()
], HabitsService);
//# sourceMappingURL=habits.service.js.map