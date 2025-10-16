import axios from './axios';

// Exchange Google authorization code for user info
export const authenticateWithGoogle = async (code) => {
  const response = await axios.post('/api/auth/google', { code });
  return response.data;
};
