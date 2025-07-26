// context/AuthContext.tsx
import * as Crypto from 'expo-crypto';
import * as LocalAuthentication from 'expo-local-authentication'; // ¡Importante!
import * as SecureStore from 'expo-secure-store';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// Define el tipo para el contexto de autenticación
type AuthContextType = {
  isAuthenticated: boolean;
  login: (password: string) => Promise<boolean>;
  loginBiometric: () => Promise<boolean>; // Nueva función para el login biométrico
  logout: () => void;
  isLoading: boolean;
};

// Crea el contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Claves para SecureStore
const PASSWORD_KEY = 'app_password';
// Podrías añadir una clave para habilitar/deshabilitar la biometría en la app si el usuario lo elige.
// const BIOMETRIC_APP_ENABLED_KEY = 'biometric_app_enabled';

// Función para hashear la contraseña
const hashPassword = async (password: string): Promise<string> => {
  return await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, password);
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // useEffect para inicializar el estado de autenticación (no asume autenticación al inicio)
  useEffect(() => {
    // Al cargar la app, no estamos autenticados hasta que el usuario lo haga explícitamente.
    // Aquí podrías cargar un token de sesión si tuvieras uno.
    setIsAuthenticated(false);
    setIsLoading(false); // La carga inicial ha terminado
  }, []);

  // Función para el login con contraseña
  const login = async (password: string): Promise<boolean> => {
    const hashedInput = await hashPassword(password);
    const storedHashed = await SecureStore.getItemAsync(PASSWORD_KEY);

    if (storedHashed && storedHashed === hashedInput) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  // Función para el login biométrico
  const loginBiometric = async (): Promise<boolean> => {
    // 1. Verificar si el dispositivo tiene hardware biométrico
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware) {
      console.log('El dispositivo no tiene hardware para autenticación biométrica.');
      return false;
    }

    // 2. Verificar si el usuario ha configurado biometría (Face ID, Huella)
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) {
      console.log('No hay biometría configurada en el dispositivo.');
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
      promptMessage: 'Usa tu biometría para iniciar sesión', // Mensaje que se muestra al usuario
      cancelLabel: 'Cancelar',
      disableDeviceFallback: true, // Esto evita que aparezca la opción de PIN/Patrón del dispositivo si la biometría falla.
                                  // Si quieres que sí se muestre, ponlo en false.
    });

    if (result.success) {
      setIsAuthenticated(true);
      return true;
    } else {
      console.log('Autenticación biométrica fallida:', result.error);
      return false;
    }
  };

  // Función para cerrar sesión
  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, loginBiometric, logout, isLoading }}>
      {/* Renderiza los hijos solo cuando la carga inicial ha terminado */}
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para usar el contexto de autenticación
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};