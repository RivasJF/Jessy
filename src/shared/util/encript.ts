import CryptoJS from "crypto-js";
import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { v4 as uuidv4 } from "uuid";

const SECRET_KEY_STORAGE_KEY = "mi-clave-secreta";
let cachedSecretKey: string | null = null;

const getEncryptionKey = async (): Promise<string> => {
  if (cachedSecretKey) return cachedSecretKey;

  try {
    let key = await SecureStore.getItemAsync(SECRET_KEY_STORAGE_KEY);

    if (!key) {
      key = uuidv4();
      await SecureStore.setItemAsync(SECRET_KEY_STORAGE_KEY, key);
    }

    cachedSecretKey = key;
    return key;
  } catch {
    if (!cachedSecretKey) {
      cachedSecretKey = uuidv4();
    }
    return cachedSecretKey;
  }
};

const deriveKey = async (secret: string) => {
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    secret,
  );

  return CryptoJS.enc.Hex.parse(hash);
};

const generateIV = async () => {
  const bytes = await Crypto.getRandomBytesAsync(16);
  return CryptoJS.lib.WordArray.create(bytes as any);
};

export const encryptData = async (plainText: string) => {
  const secret = await getEncryptionKey();
  const key = await deriveKey(secret);
  const iv = await generateIV();

  const encrypted = CryptoJS.AES.encrypt(plainText, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return iv.concat(encrypted.ciphertext).toString(CryptoJS.enc.Base64);
};

export const decryptData = async (cipherText: string) => {
  const secret = await getEncryptionKey();
  const key = await deriveKey(secret);

  const data = CryptoJS.enc.Base64.parse(cipherText);

  const iv = CryptoJS.lib.WordArray.create(data.words.slice(0, 4), 16);
  const encrypted = CryptoJS.lib.WordArray.create(
    data.words.slice(4),
    data.sigBytes - 16,
  );

  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: encrypted } as any,
    key,
    {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    },
  );

  return decrypted.toString(CryptoJS.enc.Utf8);
};
