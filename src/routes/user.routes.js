import express from 'express';
import { getAllUsers, deleteUser, updateUser } from '../controllers/user.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { isAdmin } from '../middlewares/role.middleware.js';

const router = express.Router();

router.use(protect, isAdmin);
router.get('/', getAllUsers);
router.delete('/:id', deleteUser);
router.put('/:id', updateUser);

export default router;
