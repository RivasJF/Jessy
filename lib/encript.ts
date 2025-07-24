import * as Crypto from 'expo-crypto';
import * as Random from 'expo-random';

const SECRET_KEY = 'mi-clave-secreta'; // Puedes guardarla en SecureStore o derivarla del usuario

// Convierte string a Uint8Array
const utf8ToBytes = (str: string): Uint8Array => {
  return new TextEncoder().encode(str);
};

// Convierte Uint8Array a string base64
const bytesToBase64 = (bytes: Uint8Array): string => {
  return Buffer.from(bytes).toString('base64');
};

// Convierte base64 a Uint8Array
const base64ToBytes = (base64: string): Uint8Array => {
  return Uint8Array.from(Buffer.from(base64, 'base64'));
};

// Deriva clave hash SHA-256 (usamos para AES como clave simulada)
const getHashedKey = async (): Promise<Uint8Array> => {
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    SECRET_KEY,
    { encoding: Crypto.CryptoEncoding.BASE64 }
  );
  return base64ToBytes(hash).slice(0, 16); // AES-128 requiere 16 bytes
};

// Simula cifrado (NO es AES real, pero sí ofusca el texto)
export const encryptValue = async (text: string): Promise<string> => {
  const iv = await Random.getRandomBytesAsync(8); // IV aleatorio de 8 bytes
  const key = await getHashedKey();
  const textBytes = utf8ToBytes(text);

  // XOR simple (NO uso en producción de alto riesgo, pero suficiente para ofuscación)
  const encrypted = textBytes.map((byte, index) => byte ^ key[index % key.length] ^ iv[index % iv.length]);
  const encryptedBase64 = bytesToBase64(Uint8Array.from(encrypted));
  const ivBase64 = bytesToBase64(iv);

  return `${ivBase64}:${encryptedBase64}`;
};

// Simula descifrado
export const decryptValue = async (cipher: string): Promise<string> => {
  const [ivBase64, encryptedBase64] = cipher.split(':');
  if (!ivBase64 || !encryptedBase64) throw new Error('Formato incorrecto');

  const iv = base64ToBytes(ivBase64);
  const encrypted = base64ToBytes(encryptedBase64);
  const key = await getHashedKey();

  const decrypted = encrypted.map((byte, index) => byte ^ key[index % key.length] ^ iv[index % iv.length]);
  return new TextDecoder().decode(Uint8Array.from(decrypted));
};
