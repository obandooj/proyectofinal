import express from 'express';
import { getUserProducts, getAllProducts } from '../controllers/product.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { isAdmin } from '../middlewares/role.middleware.js';

const router = express.Router();

router.get('/mine', protect, getUserProducts);
router.get('/all', protect, isAdmin, getAllProducts);

export default router;
