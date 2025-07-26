import CryptoJS from 'crypto-js';
import * as SecureStore from 'expo-secure-store';
import { v4 as uuidv4 } from 'uuid';
const SECRET_KEY_STORAGE_KEY = 'mi-clave-secreta'; 
let cachedSecretKey: string | null = null;


const getEncryptionKey = async (): Promise<string> => {
  // Si ya tenemos la clave en caché, la devolvemos
  if (cachedSecretKey) {
    return cachedSecretKey;
  }

  let key = await SecureStore.getItemAsync(SECRET_KEY_STORAGE_KEY);

  if (!key) {
    // Si la clave no existe, generamos una nueva con UUID v4
    key = uuidv4();
    await SecureStore.setItemAsync(SECRET_KEY_STORAGE_KEY, key);
    console.log('Nueva clave de cifrado generada y almacenada de forma segura.');
  } else {
    console.log('Clave de cifrado recuperada de SecureStore.');
  }

  // Almacenamos la clave en caché para futuras llamadas
  cachedSecretKey = key;
  return key;
};

export const encryptData = async (plainText: string): Promise<string> => {
  try {
    const key = await getEncryptionKey(); // Obtenemos la clave de forma asíncrona
    const encrypted = CryptoJS.AES.encrypt(plainText, key).toString();
    return encrypted;
  } catch (error) {
    console.error('Error al encriptar datos:', error);
    throw new Error('No se pudo encriptar los datos.');
  }
};

export const decryptData = async (cipherText: string): Promise<string> => {
  try {
    const key = await getEncryptionKey(); // Obtenemos la clave de forma asíncrona
    const bytes = CryptoJS.AES.decrypt(cipherText, key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return decrypted;
  } catch (error) {
    console.error('Error al desencriptar datos:', error);
    // Podría ocurrir un error si la clave es incorrecta o los datos están corruptos
    throw new Error('No se pudo desencriptar los datos. Posible clave incorrecta o datos corruptos.');
  }
};