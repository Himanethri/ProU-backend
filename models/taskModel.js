import db from '../db/db.js';

export function listTasks(filters = {}) {
  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params = [];

  if (filters.status) {
    query += ' AND status = ?';
    params.push(filters.status);
  }

  if (filters.employeeId) {
    query += ' AND employee_id = ?';
    params.push(filters.employeeId);
  }

  return db.prepare(query).all(...params);
}

export function getTaskById(id) {
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
}

export function createTask(data) {
  const stmt = db.prepare(`
    INSERT INTO tasks (title, description, status, employee_id)
    VALUES (?, ?, ?, ?)
  `);

  const result = stmt.run(
    data.title,
    data.description || null,
    data.status || 'pending',
    data.employeeId || null
  );

  return getTaskById(result.lastInsertRowid);
}

export function updateTask(id, data) {
  const existing = getTaskById(id);
  if (!existing) return null;

  const updated = {
    title: data.title ?? existing.title,
    description: data.description ?? existing.description,
    status: data.status ?? existing.status,
    employee_id: data.employeeId ?? existing.employee_id
  };

  const stmt = db.prepare(`
    UPDATE tasks
    SET title = ?, description = ?, status = ?, employee_id = ?
    WHERE id = ?
  `);

  stmt.run(
    updated.title,
    updated.description,
    updated.status,
    updated.employee_id,
    id
  );

  return getTaskById(id);
}

export function deleteTask(id) {
  const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}
