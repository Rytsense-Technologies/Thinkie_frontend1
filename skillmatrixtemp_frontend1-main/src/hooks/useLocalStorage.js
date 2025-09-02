import { decryptWithAES, encryptWithAES, encryptWithSHA } from '../services/utils/encryption';

// Default values for fallback
const defaultValues = {
  accessKey: '',
  offline: '',
  assessment: {},
};

// create new key or existing to set value
export const setLocalStorage = (key, value) => {
  try {
    if (!key || typeof key !== 'string') {
      throw new Error('Key must be a non-empty string');
    }

    const encryptedKey = encryptWithSHA(key);
    const encryptedValue = value ? encryptWithAES(value) : '';
    localStorage.setItem(encryptedKey, encryptedValue);
  } catch (error) {
    console.error('Error storing data in local storage:', error);
  }
};

// Get data from local storage with decryption
const getValueFromLocalStorage = (key) => {
  try {
    if (!key || typeof key !== 'string') {
      throw new Error('Key must be a non-empty string');
    }

    const encryptedKey = encryptWithSHA(key);
    const encryptedValue = localStorage.getItem(encryptedKey);

    if (!encryptedValue) {
      return defaultValues[key];
    }

    const decryptedValue = decryptWithAES(encryptedValue);
    return decryptedValue ? decryptedValue : defaultValues[key];
  } catch (error) {
    console.error('Error retrieving data from local storage:', error);
    return defaultValues[key];
  }
};

// remove local Storage  key
export const removeLocalStorage = (key) => {
  try {
    if (!key || typeof key !== 'string') {
      throw new Error('Key must be a non-empty string');
    }

    const encryptedKey = encryptWithSHA(key);
    localStorage.removeItem(encryptedKey);
  } catch (error) {
    console.error('Error removing data from local storage:', error);
  }
};

// Specific functions to get user type and access token
export const getAccessToken = () => getValueFromLocalStorage('accessKey');
export const getOfflineCount = () => getValueFromLocalStorage('offline');
export const getAssessment = () => getValueFromLocalStorage('assessment');
