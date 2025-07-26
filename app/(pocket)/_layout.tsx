import Button from '@/components/Button'
import { useAuth } from '@/context/AuthContext'
import { Stack, useRouter } from 'expo-router'
import { SQLiteDatabase, SQLiteProvider } from 'expo-sqlite'
import React from 'react'
import 'react-native-get-random-values'; // Importa esto al principio de tu archivo si necesitas UUIDs


export default function PocketLayout() {
  const { logout } = useAuth()
  const router = useRouter()

  const createDbIfNeeded = async (db: SQLiteDatabase) => {
    console.log("Creating database");
    try {
      await db.runAsync('PRAGMA foreign_keys = ON;');

      await db.runAsync(`
        CREATE TABLE IF NOT EXISTS cuentas (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          username TEXT NOT NULL,
          description TEXT,
          iconName TEXT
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
      console.log("Database tables created or already exist.");
    } catch (error) {
      console.error("Error creating database or inserting data:", error);
    }
  };

  const handleLogout = () => {
    logout()
    router.replace('/(auth)/login')
  }

  return (
    <>
      {/* Asegúrate de tener instalado 'expo-sqlite' y 'uuid' */}
      {/* Para 'uuid', instala: `npm install uuid` y `npm install --save-dev @types/uuid` */}
      {/* Para `react-native-get-random-values`, instala: `npm install react-native-get-random-values` y asegúrate de importarlo al principio del archivo */}
      <SQLiteProvider databaseName="cuentas.db" onInit={createDbIfNeeded}>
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
          <Stack.Screen name="[id]" options={{
            presentation: 'modal',
            headerRight: () => null // Oculta el botón Exit en la página create
          }} />
          {/*<Stack.Screen 
        name="create" 
        options={{ 
          title: 'Create', 
          presentation: 'modal',
          headerRight: () => null // Oculta el botón Exit en la página create
        }} 
      />*/}
        </Stack>
      </SQLiteProvider>
    </>
  )
}