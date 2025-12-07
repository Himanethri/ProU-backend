import express from 'express';
import morgan from 'morgan';
import employeeRoutes from './routes/employees.js';
import taskRoutes from './routes/tasks.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
app.use(morgan('dev'));
app.use(express.json());

// Health check
app.get('/', (req, res) => res.json({ status: 'ok' }));

// Routes
app.use('/employees', employeeRoutes);
app.use('/tasks', taskRoutes);

// Error handler
app.use(errorHandler);

export default app;
