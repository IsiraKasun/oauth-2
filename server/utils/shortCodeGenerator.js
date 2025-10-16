import { customAlphabet } from 'nanoid';

// Generate a 6-character short code using alphanumeric characters
export const generateShortCode = () => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const nanoid = customAlphabet(alphabet, 6);
  return nanoid();
};
