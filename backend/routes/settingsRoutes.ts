import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

// Public route to fetch global settings
router.get('/', getSettings);

// Protected route to update general settings (Super Admin, Admin, and Editor roles)
router.put('/update', protect, restrictTo('super_admin', 'admin', 'editor'), updateSettings);

export default router;
