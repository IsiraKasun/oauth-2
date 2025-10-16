// Validate URL format
export const isValidUrl = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch (error) {
    return false;
  }
};

// Validate required fields
export const validateRequiredFields = (fields, data) => {
  const missing = [];
  fields.forEach((field) => {
    if (!data[field]) {
      missing.push(field);
    }
  });
  return missing;
};
