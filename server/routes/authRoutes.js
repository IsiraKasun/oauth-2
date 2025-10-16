import express from 'express';
import { handleGoogleAuth } from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/google - Handle Google OAuth callback
router.post('/google', handleGoogleAuth);

export default router;
