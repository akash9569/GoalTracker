import express from 'express';
import { exportData, importData } from '../controllers/dataController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/export', protect, exportData);
router.post('/import', protect, importData);

export default router;
