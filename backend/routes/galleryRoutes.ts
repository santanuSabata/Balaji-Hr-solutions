import { Router } from 'express';
import { getGallery, createGalleryItem, updateGalleryItem, deleteGalleryItem } from '../controllers/galleryController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getGallery);
router.post('/', protect, restrictTo('super_admin', 'admin', 'editor'), createGalleryItem);
router.put('/:id', protect, restrictTo('super_admin', 'admin', 'editor'), updateGalleryItem);
router.delete('/:id', protect, restrictTo('super_admin', 'admin'), deleteGalleryItem); // Editors cannot delete

export default router;
