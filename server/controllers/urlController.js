import { getDatabase } from '../config/firebase.js';
import { generateShortCode } from '../utils/shortCodeGenerator.js';
import { isValidUrl, validateRequiredFields } from '../utils/validators.js';

// Create a shortened URL
export const createShortUrl = async (req, res) => {
  try {
    const { longUrl, userId } = req.body;

    // Validate required fields
    const missing = validateRequiredFields(['longUrl', 'userId'], req.body);
    if (missing.length > 0) {
      return res.status(400).json({
        error: `Missing required fields: ${missing.join(', ')}`,
      });
    }

    // Validate URL format
    if (!isValidUrl(longUrl)) {
      return res.status(400).json({
        error: 'Invalid URL format. URL must start with http:// or https://',
      });
    }

    // Generate unique short code
    const shortCode = generateShortCode();
    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    // Save to Firebase under user's node
    const db = getDatabase();
    const urlRef = db.ref(`users/${userId}/shortUrls/${shortCode}`);

    await urlRef.set({
      sourceUrl: longUrl,
      shortUrl: shortUrl,
      createdAt: new Date().toISOString(),
    });

    res.json({
      success: true,
      data: {
        shortCode,
        sourceUrl: longUrl,
        shortUrl: shortUrl,
      },
    });
  } catch (error) {
    console.error('Create Short URL Error:', error.message);
    res.status(500).json({
      error: 'Failed to create short URL',
      details: error.message,
    });
  }
};

// Get all short URLs for a user
export const getUserUrls = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const db = getDatabase();
    const urlsRef = db.ref(`users/${userId}/shortUrls`);
    const snapshot = await urlsRef.once('value');

    const urls = [];
    snapshot.forEach((childSnapshot) => {
      urls.push({
        shortCode: childSnapshot.key,
        ...childSnapshot.val(),
      });
    });

    res.json({
      success: true,
      data: urls,
    });
  } catch (error) {
    console.error('Get User URLs Error:', error.message);
    res.status(500).json({
      error: 'Failed to fetch URLs',
      details: error.message,
    });
  }
};

// Redirect short code to original URL
export const redirectShortUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    if (!shortCode) {
      return res.status(400).json({ error: 'Short code is required' });
    }

    // Search for the short code across all users
    const db = getDatabase();
    const usersRef = db.ref('users');
    const snapshot = await usersRef.once('value');

    let targetUrl = null;

    snapshot.forEach((userSnapshot) => {
      const shortUrls = userSnapshot.child('shortUrls').val();
      if (shortUrls && shortUrls[shortCode]) {
        targetUrl = shortUrls[shortCode].sourceUrl;
      }
    });

    if (targetUrl) {
      return res.redirect(targetUrl);
    } else {
      return res.status(404).json({
        error: 'Short URL not found',
      });
    }
  } catch (error) {
    console.error('Redirect Error:', error.message);
    res.status(500).json({
      error: 'Failed to redirect',
      details: error.message,
    });
  }
};

// Get all database values (for debugging)
export const getDataBaseValues = async (req, res) => {
  try {
    console.log('HI');
    const db = getDatabase();
    const usersRef = db.ref('users');
    console.log(usersRef);
    const snapshot = await usersRef.once('value');
    
    res.json({
      success: true,
      data: snapshot.val(),
    });
  } catch (error) {
    console.error('Get Database Values Error:', error.message);
    res.status(500).json({
      error: 'Failed to fetch database values',
      details: error.message,
    });
  }
};
