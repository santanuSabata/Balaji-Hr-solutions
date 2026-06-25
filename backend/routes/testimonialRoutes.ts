import { Router } from 'express';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../controllers/testimonialController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getTestimonials);
router.post('/', protect, restrictTo('super_admin', 'admin', 'editor'), createTestimonial);
router.put('/:id', protect, restrictTo('super_admin', 'admin', 'editor'), updateTestimonial);
router.delete('/:id', protect, restrictTo('super_admin', 'admin'), deleteTestimonial); // Editors cannot delete

export default router;
