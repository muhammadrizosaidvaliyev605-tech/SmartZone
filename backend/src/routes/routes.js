

import { Router } from "express";
import userRoutes from './userRouts.js';
import categoryRoutes from './categoryRoutes.js';
import userAdminRoutes from './userAdminRoutes.js'
import productRoutes from './productRoutes.js'


const router = Router();

router.use("/api/v1", userRoutes);
router.use("/api/v1", categoryRoutes);
router.use("/api/v1", productRoutes);
router.use("/api/v1", userAdminRoutes);

export default router;
