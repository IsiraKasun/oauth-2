import express from 'express';
import { createShortUrl, getUserUrls, getDataBaseValues } from '../controllers/urlController.js';

const router = express.Router();

// POST /api/shorten - Create a shortened URL
router.post('/shorten', createShortUrl);

// GET /api/urls/:userId - Get all URLs for a user
router.get('/urls/:userId', getUserUrls);

router.get('/getDatabaseValues', getDataBaseValues);

export default router;
