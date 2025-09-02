import CryptoJS from 'crypto-js';

const getSecretKey = () => {
  const secretKey = import.meta.env.VITE_ENCRYPTION_KEY;
  if (!secretKey) {
    console.error('Encryption key (VITE_ENCRYPTION_KEY) is not defined in the environment variables');
    return null;
  }
  return secretKey;
};

export const encryptWithAES = (data) => {
  const secretKey = getSecretKey();
  if (!secretKey) return '';
  return CryptoJS.AES.encrypt(data, secretKey).toString();
};

export const encryptWithSHA = (data) => {
  const secretKey = getSecretKey();
  if (!secretKey) return '';
  return CryptoJS.SHA256(data + secretKey).toString();
};

export const decryptWithAES = (encryptedData) => {
  const secretKey = getSecretKey();
  if (!secretKey) return '';
  const bytes = CryptoJS.AES.decrypt(encryptedData, secretKey);
  return bytes.toString(CryptoJS.enc.Utf8);
};
