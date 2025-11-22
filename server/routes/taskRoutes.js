import express from 'express';
import {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    archiveTask,
    getArchivedTasks
} from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getTasks).post(protect, createTask);
router.route('/archived').get(protect, getArchivedTasks);
router.route('/:id').put(protect, updateTask).delete(protect, deleteTask);
router.route('/:id/complete').patch(protect, toggleTaskCompletion);
router.route('/:id/archive').patch(protect, archiveTask);

export default router;
