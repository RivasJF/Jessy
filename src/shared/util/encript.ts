import * as SecureStore from "expo-secure-store";
import nacl from "tweetnacl";
import { v4 as uuidv4 } from "uuid";

const SECRET_KEY_STORAGE_KEY = "mi-clave-secreta";
let cachedSecretKey: string | null = null;
let cachedNaclKey: Uint8Array | null = null;

// Convertir UUID string a Uint8Array de 32 bytes para NaCl
const stringToKey = (keyString: string): Uint8Array => {
  const encoder = new TextEncoder();
  const encoded = encoder.encode(keyString);
  const key = new Uint8Array(32);
  for (let i = 0; i < Math.min(encoded.length, 32); i++) {
    key[i] = encoded[i];
  }
  return key;
};

// Convertir Uint8Array a hex string
const bytesToHex = (bytes: Uint8Array): string => {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};

// Convertir hex string a Uint8Array
const hexToBytes = (hex: string): Uint8Array => {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
  }
  return bytes;
};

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
    console.log(
      "Nueva clave de cifrado generada y almacenada de forma segura.",
    );
  } else {
    console.log("Clave de cifrado recuperada de SecureStore.");
  }

  // Almacenamos la clave en caché para futuras llamadas
  cachedSecretKey = key;
  cachedNaclKey = stringToKey(key);
  return key;
};

export const encryptData = async (plainText: string): Promise<string> => {
  try {
    await getEncryptionKey();

    if (!cachedNaclKey) {
      throw new Error("Clave de cifrado no disponible");
    }

    const encoder = new TextEncoder();
    const message = encoder.encode(plainText);

    // Generar nonce aleatorio (24 bytes)
    const nonce = nacl.randomBytes(24);

    // Encriptar usando secretbox
    const encrypted = nacl.secretbox(message, nonce, cachedNaclKey);

    if (!encrypted) {
      throw new Error("Fallo en la encriptación");
    }

    // Combinar nonce + encrypted en un solo buffer
    const combined = new Uint8Array(nonce.length + encrypted.length);
    combined.set(nonce);
    combined.set(encrypted, nonce.length);

    // Convertir a hex string para almacenar
    return bytesToHex(combined);
  } catch (error) {
    console.error("Error al encriptar datos:", error);
    throw new Error(
      `No se pudo encriptar los datos: ${(error as Error).message}`,
    );
  }
};

export const decryptData = async (cipherText: string): Promise<string> => {
  try {
    await getEncryptionKey();

    if (!cachedNaclKey) {
      throw new Error("Clave de cifrado no disponible");
    }

    // Convertir hex string a bytes
    const combined = hexToBytes(cipherText);

    // Extraer nonce (primeros 24 bytes) y encrypted (resto)
    const nonce = combined.slice(0, 24);
    const encrypted = combined.slice(24);

    // Desencriptar
    const decrypted = nacl.secretbox.open(encrypted, nonce, cachedNaclKey);

    if (!decrypted) {
      throw new Error("Fallo en la desencriptación - clave o datos inválidos");
    }

    const decoder = new TextDecoder();
    return decoder.decode(decrypted);
  } catch (error) {
    console.error("Error al desencriptar datos:", error);
    throw new Error(
      `No se pudo desencriptar los datos: ${(error as Error).message}`,
    );
  }
};
