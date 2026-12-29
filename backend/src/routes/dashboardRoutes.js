import { Router } from 'express';
import { getAdminDashboardStats, getUserDashboardStats } from '../controllers/dashboardController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/admin', authenticate, authorize('ADMIN'), getAdminDashboardStats);
router.get('/user', authenticate, authorize('USER'), getUserDashboardStats);

export default router;
