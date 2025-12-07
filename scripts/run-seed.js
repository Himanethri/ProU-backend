import fs from 'fs';
import path from 'path';
import db from '../db/db.js';

const seedFile = path.resolve('db/sample_data/seed.sql');

if (!fs.existsSync(seedFile)) {
  console.error('No seed file found');
  process.exit(1);
}

const sql = fs.readFileSync(seedFile, 'utf8');
db.exec(sql);
console.log('Seed data inserted.');
