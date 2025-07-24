import Button from '@/components/Button'
import { useAuth } from '@/context/AuthContext'
import { Stack, useRouter } from 'expo-router'
import { SQLiteDatabase, SQLiteProvider } from 'expo-sqlite'
import React from 'react'
import 'react-native-get-random-values'; // Importa esto al principio de tu archivo si necesitas UUIDs
import { v4 as uuidv4 } from 'uuid'; // Para generar IDs únicos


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

      // --- INSERCIÓN RÁPIDA DE DATOS DE EJEMPLO ---
      // Verifica si la tabla 'cuentas' está vacía
      // const { row: countRow } = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM cuentas;'); // Línea anterior
      const countResult = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM cuentas;');
      const count = countResult?.count || 0; // Accede directamente a 'count' y maneja el caso null
      if (count === 0) {
        console.log("Inserting sample data...");

        const cuenta1Id = uuidv4(); // Genera un ID único para la primera cuenta
        await db.runAsync(
          'INSERT INTO cuentas (id, title, username, description, iconName) VALUES (?, ?, ?, ?, ?);',
          [cuenta1Id, 'Netflix', 'miemail@ejemplo.com', 'Cuenta de streaming personal', 'monitor']
        );

        // Añadir campos adicionales para Netflix
        await db.runAsync(
          'INSERT INTO campos_adicionales (id, cuenta_id, type, value) VALUES (?, ?, ?, ?);',
          [uuidv4(), cuenta1Id, 'password', 'MiContraseñaSegura123!']
        );
        await db.runAsync(
          'INSERT INTO campos_adicionales (id, cuenta_id, type, value) VALUES (?, ?, ?, ?);',
          [uuidv4(), cuenta1Id, 'url', 'https://www.netflix.com']
        );
        await db.runAsync(
          'INSERT INTO campos_adicionales (id, cuenta_id, type, value) VALUES (?, ?, ?, ?);',
          [uuidv4(), cuenta1Id, 'note', 'Recordar actualizar la suscripción en diciembre.']
        );

        const cuenta2Id = uuidv4(); // Genera un ID único para la segunda cuenta
        await db.runAsync(
          'INSERT INTO cuentas (id, title, username, description, iconName) VALUES (?, ?, ?, ?, ?);',
          [cuenta2Id, 'Banco Principal', 'usuario.banco', 'Acceso a la banca en línea', 'dollar-sign']
        );

        // Añadir campos adicionales para Banco Principal
        await db.runAsync(
          'INSERT INTO campos_adicionales (id, cuenta_id, type, value) VALUES (?, ?, ?, ?);',
          [uuidv4(), cuenta2Id, 'pin', '1234']
        );
        await db.runAsync(
          'INSERT INTO campos_adicionales (id, cuenta_id, type, value) VALUES (?, ?, ?, ?);',
          [uuidv4(), cuenta2Id, 'password', 'ClaveBancariaSuperSecreta456#']
        );
        await db.runAsync(
          'INSERT INTO campos_adicionales (id, cuenta_id, type, value) VALUES (?, ?, ?, ?);',
          [uuidv4(), cuenta2Id, 'phone', '5512345678']
        );

        console.log("Sample data inserted successfully.");
      } else {
        console.log("Database already contains data, skipping sample data insertion.");
      }
      // --- FIN DE LA INSERCIÓN RÁPIDA ---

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