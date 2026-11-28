/**
 * API route aggregator.
 * Mounts all route modules under their respective paths.
 *
 * Future routes (auth, menu, categories, orders, reservations, admin)
 * will be added here as they are implemented.
 */
const express = require('express');
const router = express.Router();

const healthRoutes = require('./health.routes');
const categoryRoutes = require('./category.routes');
const menuRoutes = require('./menu.routes');

// Health check
router.use('/health', healthRoutes);
router.use('/categories', categoryRoutes);
router.use('/menu', menuRoutes);

// Future route mounts:
// router.use('/auth', authRoutes);
// router.use('/reservations', reservationRoutes);
// router.use('/orders', orderRoutes);
// router.use('/settings', settingsRoutes);
// router.use('/admin', adminRoutes);

module.exports = router;
