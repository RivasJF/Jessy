import * as SecureStore from "expo-secure-store";
import { v4 as uuidv4 } from "uuid";

const SECRET_KEY_STORAGE_KEY = "mi-clave-secreta";
let cachedSecretKey: string | null = null;

// Función simple de encriptación Base64 + XOR (sin Buffer, solo JavaScript estándar)
const simpleEncrypt = (text: string, key: string): string => {
  // Convertir texto a base64 usando btoa
  const encoded = btoa(unescape(encodeURIComponent(text)));

  // XOR simple con la clave
  let result = "";
  for (let i = 0; i < encoded.length; i++) {
    const charCode = encoded.charCodeAt(i) ^ key.charCodeAt(i % key.length);
    result += String.fromCharCode(charCode);
  }

  // Codificar el resultado en base64 para almacenamiento seguro
  return btoa(unescape(encodeURIComponent(result)));
};

// Función simple de desencriptación
const simpleDecrypt = (encryptedText: string, key: string): string => {
  try {
    // Decodificar desde base64
    const decoded = decodeURIComponent(escape(atob(encryptedText)));

    // Revertir XOR
    let result = "";
    for (let i = 0; i < decoded.length; i++) {
      const charCode = decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length);
      result += String.fromCharCode(charCode);
    }

    // Decodificar desde base64 el resultado original
    return decodeURIComponent(escape(atob(result)));
  } catch (error) {
    console.error("Error en desencriptación:", error);
    throw error;
  }
};

const getEncryptionKey = async (): Promise<string> => {
  // Si ya tenemos la clave en caché, la devolvemos
  if (cachedSecretKey) {
    return cachedSecretKey;
  }

  try {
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
    return key;
  } catch (error) {
    console.warn(
      "Error accediendo a SecureStore, usando clave en memoria:",
      error,
    );
    // Fallback: generar clave en memoria si SecureStore no funciona
    if (!cachedSecretKey) {
      cachedSecretKey = uuidv4();
      console.log(
        "Clave de cifrado generada en memoria (SecureStore no disponible).",
      );
    }
    return cachedSecretKey;
  }
};

export const encryptData = async (plainText: string): Promise<string> => {
  try {
    const key = await getEncryptionKey();
    console.log("Encriptando con clave:", key.substring(0, 8) + "...");
    console.log("Texto a encriptar:", plainText);

    const encrypted = simpleEncrypt(plainText, key);

    console.log("Encriptado exitosamente:", encrypted.substring(0, 20) + "...");
    return encrypted;
  } catch (error) {
    console.error("Error al encriptar datos - Detalles:", error);
    console.error("Tipo de error:", typeof error);
    console.error("Stack:", (error as Error).stack);
    throw new Error(
      `No se pudo encriptar los datos: ${(error as Error).message}`,
    );
  }
};

export const decryptData = async (cipherText: string): Promise<string> => {
  try {
    const key = await getEncryptionKey();
    const decrypted = simpleDecrypt(cipherText, key);
    return decrypted;
  } catch (error) {
    console.error("Error al desencriptar datos:", error);
    throw new Error(
      "No se pudo desencriptar los datos. Posible clave incorrecta o datos corruptos.",
    );
  }
};
