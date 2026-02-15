// Claves de SecureStore
export const SECURE_STORE_KEYS = {
  PASSWORD: process.env.EXPO_PUBLIC_PASSWORD_KEY || "app_password",
} as const;
