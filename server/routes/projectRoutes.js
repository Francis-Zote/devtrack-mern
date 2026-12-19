import { Router } from 'express';
import { createProject, deleteProject, getProject, listProjects, updateProject } from '../controllers/projectController.js';
import { validate } from '../middleware/validate.js';
import { projectSchema, projectUpdateSchema } from '../validators/schemas.js';

const router = Router();
router.get('/', listProjects);
router.post('/', validate(projectSchema), createProject);
router.get('/:id', getProject);
router.patch('/:id', validate(projectUpdateSchema), updateProject);
router.delete('/:id', deleteProject);
export default router;
