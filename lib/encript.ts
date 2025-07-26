import CryptoJS from 'crypto-js';
const SECRET_KEY = 'mi-clave-secreta'; 

const getKey =():string => {
  return SECRET_KEY;
};

export const encryptData = async (plainText: string) => {
  const key = getKey();
  const encrypted = CryptoJS.AES.encrypt(plainText, key).toString();
  return encrypted;
};

export const decryptData = async (cipherText: string) => {
  const key = getKey();
  const bytes = CryptoJS.AES.decrypt(cipherText, key);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);
  return decrypted;
};
