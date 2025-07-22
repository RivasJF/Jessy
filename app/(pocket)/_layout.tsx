import Button from '@/components/Button'
import { useAuth } from '@/context/AuthContext'
import { Stack, useRouter } from 'expo-router'
import { SQLiteProvider } from 'expo-sqlite'
import React from 'react'


export default function PocketLayout() {
  const { logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.replace('/(auth)/login')
  }

  return (
    <>
    <SQLiteProvider
            databaseName='DataTag.db'
            onInit={async (db) => {
              await db.execAsync(`
    CREATE TABLE IF NOT EXISTS cuentas (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      username TEXT NOT NULL,
      description TEXT,
      icon TEXT
    );
    
    CREATE TABLE IF NOT EXISTS campos_adicionales (
      id TEXT PRIMARY KEY,
      cuenta_id TEXT NOT NULL,
      type TEXT NOT NULL,
      value TEXT,
      FOREIGN KEY (cuenta_id) REFERENCES cuentas(id) ON DELETE CASCADE
    );
    `)}}>
    <Stack
      screenOptions={{
        headerStyle: { 
          backgroundColor: '#1a1a1a', // Más oscuro para mejor contraste
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 20,
        },
        headerRight: () => (
          <Button 
            title="Exit" 
            onPress={handleLogout} 
            style={{
              backgroundColor: '#10b981', // Verde más vibrante y moderno
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 8,
              minWidth: 80,
              shadowColor: '#10b981',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
              elevation: 3,
            }} 
          />
        )
      }}>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen 
        name="create" 
        options={{ 
          title: 'Create', 
          presentation: 'modal',
          headerRight: () => null // Oculta el botón Exit en la página create
        }} 
      />
      <Stack.Screen name="[id]" options={{ 
          presentation: 'modal',
          headerRight: () => null // Oculta el botón Exit en la página create
        }} />
    </Stack>
    </SQLiteProvider>
    </>
  )
}