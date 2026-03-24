import express from 'express';
import * as authController from '../controllers/authController.js';

const router = express.Router();

// POST /auth/register
router.post('/register', authController.register);

// POST /auth/login
router.post('/login', authController.login);

export default router;
