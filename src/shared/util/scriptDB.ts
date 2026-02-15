import { SQLiteDatabase } from "expo-sqlite";

export const createDbIfNeeded = async (db: SQLiteDatabase) => {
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
