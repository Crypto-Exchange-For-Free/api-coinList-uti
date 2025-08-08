import { Router } from 'express';
import publicRouter from './publicRouter';
import authMiddleware from '@/common/middlewares/auth.middleware';
import AdminRouter from './adminRouter';
import adminMiddleware from '@/common/middlewares/admin.middlewares';
const router = Router();

router.use('/public', publicRouter);
router.use('/admin', authMiddleware, adminMiddleware, AdminRouter);
export default router;
