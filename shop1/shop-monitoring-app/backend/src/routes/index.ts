import express from 'express';
import authRoutes from './auth.routes';
import stockRoutes from './stock.routes';
import salesRoutes from './sales.routes';
import reportsRoutes from './reports.routes';
import sectionsRoutes from './sections.routes';
import usersRoutes from './users.routes';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/stock', stockRoutes);
router.use('/sales', salesRoutes);
router.use('/reports', reportsRoutes);
router.use('/sections', sectionsRoutes);
router.use('/users', usersRoutes);

export default router;