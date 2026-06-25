import { Router } from 'express';
import { getServices, createService, updateService, deleteService } from '../controllers/serviceController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getServices);
router.post('/', protect, restrictTo('super_admin', 'admin', 'editor'), createService);
router.put('/:id', protect, restrictTo('super_admin', 'admin', 'editor'), updateService);
router.delete('/:id', protect, restrictTo('super_admin', 'admin'), deleteService); // Editors cannot delete

export default router;
