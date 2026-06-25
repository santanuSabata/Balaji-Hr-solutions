import { Router } from 'express';
import { getEnquiries, createEnquiry, updateEnquiryStatus, deleteEnquiry } from '../controllers/enquiryController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

// Public submission route
router.post('/', createEnquiry);

// Secured administrative routes
router.get('/', protect, restrictTo('super_admin', 'admin', 'editor'), getEnquiries);
router.put('/:id/status', protect, restrictTo('super_admin', 'admin', 'editor'), updateEnquiryStatus);
router.delete('/:id', protect, restrictTo('super_admin', 'admin'), deleteEnquiry); // Editors cannot delete inquiries

export default router;
