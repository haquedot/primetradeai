import express from 'express';
import * as taskController from '../controllers/taskController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// All task routes require authentication
router.use(authenticate);

router.post('/', taskController.create);
router.get('/', taskController.getAll);
router.get('/:id', taskController.getOne);
router.put('/:id', taskController.update);
router.delete('/:id', taskController.remove);

export default router;
