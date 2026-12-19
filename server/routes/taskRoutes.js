import { Router } from 'express';
import { createTask, deleteTask, listTasks, updateTask } from '../controllers/taskController.js';
import { validate } from '../middleware/validate.js';
import { taskSchema, taskUpdateSchema } from '../validators/schemas.js';

const router = Router();
router.get('/', listTasks);
router.post('/', validate(taskSchema), createTask);
router.patch('/:id', validate(taskUpdateSchema), updateTask);
router.delete('/:id', deleteTask);
export default router;
