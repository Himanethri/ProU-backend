import express from 'express';
import { body, validationResult } from 'express-validator';
import * as EmployeeModel from '../models/employeeModel.js';

const router = express.Router();

// GET ALL EMPLOYEES
router.get('/', (req, res) => {
  const employees = EmployeeModel.listEmployees();
  res.json(employees);
});

// CREATE EMPLOYEE
router.post(
  '/',
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('role').optional().isString().withMessage('Role must be a string'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // Prevent duplicate email
      const exists = EmployeeModel.findByEmail(req.body.email);
      if (exists) {
        return res.status(400).json({ error: 'Email already exists' });
      }

      const employee = EmployeeModel.createEmployee(req.body);
      res.status(201).json(employee);
    } catch (err) {
      next(err);
    }
  }
);

export default router;
