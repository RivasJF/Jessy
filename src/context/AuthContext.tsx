// context/AuthContext.tsx
import * as LocalAuthentication from "expo-local-authentication"; // ¡Importante!
import * as SecureStore from "expo-secure-store";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { SECURE_STORE_KEYS } from "../config/constants";
import { hashPassword } from "../shared/util/hasher";

// Define el tipo para el contexto de autenticación
type AuthContextType = {
  isAuthenticated: boolean;
  hasPassword: boolean; // Nueva propiedad para saber si existe usuario registrado
  login: (password: string) => Promise<boolean>;
  loginBiometric: () => Promise<boolean>; // Nueva función para el login biométrico
  logout: () => void;
  registerPassword: (password: string) => Promise<boolean>; // Nueva función para registrar
  isLoading: boolean;
};

// Crea el contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [hasPassword, setHasPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // useEffect para inicializar el estado de autenticación
  useEffect(() => {
    const checkPassword = async () => {
      const stored = await SecureStore.getItemAsync(SECURE_STORE_KEYS.PASSWORD);
      setHasPassword(!!stored); // Si existe password, hasPassword será true
      setIsAuthenticated(false);
      setIsLoading(false);
    };
    checkPassword();
  }, []);

  // Función para el login con contraseña
  const login = async (password: string): Promise<boolean> => {
    const hashedInput = await hashPassword(password);
    const storedHashed = await SecureStore.getItemAsync(
      SECURE_STORE_KEYS.PASSWORD,
    );

    if (storedHashed && storedHashed === hashedInput) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  // Función para registrar una nueva contraseña
  const registerPassword = async (password: string): Promise<boolean> => {
    try {
      const hashedPassword = await hashPassword(password);
      await SecureStore.setItemAsync(
        SECURE_STORE_KEYS.PASSWORD,
        hashedPassword,
      );
      setHasPassword(true);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.error("Error al registrar contraseña:", error);
      return false;
    }
  };

  // Función para el login biométrico
  const loginBiometric = async (): Promise<boolean> => {
    // 1. Verificar si el dispositivo tiene hardware biométrico
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware) {
      console.log(
        "El dispositivo no tiene hardware para autenticación biométrica.",
      );
      return false;
    }

    // 2. Verificar si el usuario ha configurado biometría (Face ID, Huella)
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) {
      console.log("No hay biometría configurada en el dispositivo.");
      return false;
    }

    // Opcional: Si quieres que el usuario "active" la biometría en la app después de un login con contraseña,
    // podrías verificar aquí una clave en SecureStore, por ejemplo:
    // const biometricAppEnabled = await SecureStore.getItemAsync(BIOMETRIC_APP_ENABLED_KEY);
    // if (!biometricAppEnabled) {
    //   console.log('La biometría no está habilitada para esta aplicación.');
    //   return false;
    // }

    // 3. Realizar la autenticación biométrica
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Usa tu biometría para iniciar sesión", // Mensaje que se muestra al usuario
      cancelLabel: "Cancelar",
      disableDeviceFallback: true, // Esto evita que aparezca la opción de PIN/Patrón del dispositivo si la biometría falla.
      // Si quieres que sí se muestre, ponlo en false.
    });

    if (result.success) {
      setIsAuthenticated(true);
      return true;
    } else {
      console.log("Autenticación biométrica fallida:", result.error);
      return false;
    }
  };

  // Función para cerrar sesión
  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        hasPassword,
        login,
        loginBiometric,
        logout,
        registerPassword,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para usar el contexto de autenticación
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};
