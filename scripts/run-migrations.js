import fs from 'fs';
import path from 'path';
import db from '../db/db.js';

const migrationsDir = path.resolve('db/migrations');
const files = fs.readdirSync(migrationsDir).sort();

files.forEach(file => {
  const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
  db.exec(sql);
  console.log('Applied', file);
});

console.log('Migrations complete.');
