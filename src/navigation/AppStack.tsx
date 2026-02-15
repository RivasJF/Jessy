import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SQLiteDatabase, SQLiteProvider } from "expo-sqlite";
import React from "react";
import Home from "../feature/home/screens";

const Stack = createNativeStackNavigator();

const createDbIfNeeded = async (db: SQLiteDatabase) => {
  console.log("Creating database");
  try {
    await db.runAsync("PRAGMA foreign_keys = ON;");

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

export const AppStack = () => {
  return (
    <SQLiteProvider databaseName="cuentas.db" onInit={createDbIfNeeded}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </SQLiteProvider>
  );
};
