import axios from 'axios';
import { getDatabase } from '../config/firebase.js';

// Exchange authorization code for access token and fetch user info
export const handleGoogleAuth = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Authorization code is required' });
    }

    // Exchange code for access token
    const tokenResponse = await axios.post('https://oauth2.googleapis.com/token', {
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI,
      grant_type: 'authorization_code',
    });

    const { access_token } = tokenResponse.data;

    // Fetch user info from Google People API
    const userInfoResponse = await axios.get(
      'https://people.googleapis.com/v1/people/me?personFields=names,emailAddresses,photos',
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }
    );

    const userData = userInfoResponse.data;

    // Extract user information
    const googleId = userData.resourceName.split('/')[1];
    const name = userData.names?.[0]?.displayName || 'Unknown User';
    const email = userData.emailAddresses?.[0]?.value || '';
    const photo = userData.photos?.[0]?.url || '';

    // Save user to Firebase
    const db = getDatabase();
    const userRef = db.ref(`users/${googleId}`);
    
    await userRef.update({
      name,
      email,
      photo,
      lastLogin: new Date().toISOString(),
    });

    // Return user profile
    res.json({
      success: true,
      user: {
        googleId,
        name,
        email,
        photo,
      },
    });
  } catch (error) {
    console.error('Google Auth Error:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Authentication failed',
      details: error.response?.data?.error_description || error.message,
    });
  }
};
