import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbFile = path.resolve('db/dev.sqlite3');
if (!fs.existsSync(path.dirname(dbFile))) fs.mkdirSync(path.dirname(dbFile), { recursive: true });

const db = new Database(dbFile);
export default db;
