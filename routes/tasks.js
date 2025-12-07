import express from 'express';
import { body, validationResult } from 'express-validator';
import * as TaskModel from '../models/taskModel.js';
import * as EmployeeModel from '../models/employeeModel.js';

const router = express.Router();

const allowedStatuses = ['Open', 'In Progress', 'Completed'];

// GET TASKS WITH FILTERS
router.get('/', (req, res) => {
  const { status, employeeId } = req.query;
  const filters = {};

  if (status) filters.status = status;
  if (employeeId) filters.employeeId = employeeId;

  const tasks = TaskModel.listTasks(filters);
  res.json(tasks);
});

// CREATE TASK
router.post(
  '/',
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('status')
    .optional()
    .isIn(allowedStatuses)
    .withMessage(`Status must be one of: ${allowedStatuses.join(', ')}`),
  body('employeeId').optional().isInt().toInt(),
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      if (req.body.employeeId) {
        const emp = EmployeeModel.getEmployeeById(req.body.employeeId);
        if (!emp) return res.status(400).json({ error: 'Employee not found' });
      }

      const task = TaskModel.createTask({
        title: req.body.title,
        description: req.body.description,
        status: req.body.status || 'Open',
        employeeId: req.body.employeeId || null,
      });

      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  }
);

// GET TASK BY ID
router.get('/:id', (req, res) => {
  const task = TaskModel.getTaskById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// UPDATE TASK
router.put(
  '/:id',
  body('status')
    .optional()
    .isIn(allowedStatuses)
    .withMessage(`Status must be one of: ${allowedStatuses.join(', ')}`),
  body('employeeId').optional().isInt().toInt(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      if (req.body.employeeId) {
        const emp = EmployeeModel.getEmployeeById(req.body.employeeId);
        if (!emp) return res.status(400).json({ error: 'Employee not found' });
      }

      const updated = TaskModel.updateTask(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'Task not found' });

      res.json(updated);
    } catch (err) {
      next(err);
    }
  }
);

// DELETE TASK
router.delete('/:id', (req, res) => {
  const deleted = TaskModel.deleteTask(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Task not found' });

  res.json({ success: true });
});

export default router;
