import { Router } from 'express';
import { getUsers, createUser, updateUser, deleteUser } from '../controllers/userController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

// Only Super Admins can manage other Admin Users
router.get('/', protect, restrictTo('super_admin'), getUsers);
router.post('/', protect, restrictTo('super_admin'), createUser);
router.put('/:id', protect, restrictTo('super_admin'), updateUser);
router.delete('/:id', protect, restrictTo('super_admin'), deleteUser);

export default router;
