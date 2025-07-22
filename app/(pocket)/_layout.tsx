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
      databaseName="cuentas.db"
      onInit={async (db) => {
        // 1️⃣ Habilitar claves foráneas como recomienda el video
        await db.runAsync('PRAGMA foreign_keys = ON;');

        // 2️⃣ Crear tablas de cuentas y campos adicionales
        await db.runAsync(`
          CREATE TABLE IF NOT EXISTS cuentas (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            username TEXT NOT NULL,
            description TEXT,
            icon TEXT
          );
        `);

        await db.runAsync(`
          CREATE TABLE IF NOT EXISTS campos_adicionales (
            id TEXT PRIMARY KEY,
            cuenta_id TEXT NOT NULL,
            type TEXT NOT NULL,
            value TEXT,
            FOREIGN KEY (cuenta_id) REFERENCES cuentas(id) ON DELETE CASCADE
          );
        `);

        // 3️⃣ Insertar datos de ejemplo (solo si no existen)
        const existe = await db.getFirstAsync<{ count: number }>(
          'SELECT COUNT(*) AS count FROM cuentas WHERE id = ?;',
          ['1']
        );

        if (!existe || existe.count === 0) {
          await db.runAsync(
            `INSERT INTO cuentas (id, title, username, description, icon)
             VALUES (?, ?, ?, ?, ?)`,
            ['1', 'Gmail', 'john.doe@gmail.com', 'Cuenta de correo personal', 'mail']
          );
          await db.runAsync(
            `INSERT INTO campos_adicionales (id, cuenta_id, type, value)
             VALUES (?, ?, ?, ?)`,
            ['field-1', '1', 'password', 'gmailP@ssw0rd!']
          );
          await db.runAsync(
            `INSERT INTO campos_adicionales (id, cuenta_id, type, value)
             VALUES (?, ?, ?, ?)`,
            ['field-2', '1', 'phone', '+1 555-000-1111']
          );
        }
      }}
    >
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