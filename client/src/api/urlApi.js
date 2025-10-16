import axios from './axios';

// Create a shortened URL
export const createShortUrl = async (longUrl, userId) => {
  const response = await axios.post('/api/shorten', { longUrl, userId });
  return response.data;
};

// Get all URLs for a user
export const getUserUrls = async (userId) => {
  const response = await axios.get(`/api/urls/${userId}`);
  return response.data;
};
