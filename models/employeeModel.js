import db from '../db/db.js';

export function listEmployees() {
  return db.prepare('SELECT * FROM employees').all();
}

export function getEmployeeById(id) {
  return db.prepare('SELECT * FROM employees WHERE id = ?').get(id);
}

export function findByEmail(email) {
  return db.prepare('SELECT * FROM employees WHERE email = ?').get(email);
}

export function createEmployee(data) {
  const stmt = db.prepare(`
    INSERT INTO employees (name, role, email)
    VALUES (?, ?, ?)
  `);

  const result = stmt.run(data.name, data.role || null, data.email);
  return getEmployeeById(result.lastInsertRowid);
}
