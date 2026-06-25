import { Router } from 'express';
import { getCmsData, updateHomeCms, updateAboutCms, updateContactCms } from '../controllers/cmsController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

// Public route to fetch all CMS text
router.get('/', getCmsData);

// Protected routes to modify website text (Editors can edit, Super Admins can edit)
router.put('/home', protect, restrictTo('super_admin', 'admin', 'editor'), updateHomeCms);
router.put('/about', protect, restrictTo('super_admin', 'admin', 'editor'), updateAboutCms);
router.put('/contact', protect, restrictTo('super_admin', 'admin', 'editor'), updateContactCms);

export default router;
