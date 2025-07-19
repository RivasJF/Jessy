import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type AuthContextType = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  useEffect(() => {
  // Simula carga inicial, luego cambia a false (o usa AsyncStorage)
  const load = async () => {
    // aquí podrías leer desde AsyncStorage
    setIsAuthenticated(false);
    setIsLoading(false);
  };

  load();
}, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
  {!isLoading && children}
</AuthContext.Provider>

  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};
