import { Router } from 'express';
import { getTeamMembers, createTeamMember, updateTeamMember, deleteTeamMember } from '../controllers/teamController';
import { protect, restrictTo } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getTeamMembers);
router.post('/', protect, restrictTo('super_admin', 'admin', 'editor'), createTeamMember);
router.put('/:id', protect, restrictTo('super_admin', 'admin', 'editor'), updateTeamMember);
router.delete('/:id', protect, restrictTo('super_admin', 'admin'), deleteTeamMember); // Editors cannot delete

export default router;
