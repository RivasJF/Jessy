/**
 * Repositorio de Cuentas
 * Maneja todas las operaciones CRUD para la tabla de cuentas
 */

import { SQLiteDatabase } from "expo-sqlite";
import { v4 as uuidv4 } from "uuid"; // Para generar IDs únicos
import { CuentaFromDB, CuentaItem } from "../types/database.types";

export class CuentasRepository {
  constructor(private db: SQLiteDatabase) {}

  /**
   * Obtiene todas las cuentas
   */
  async getAllCuentas(): Promise<CuentaItem[]> {
    try {
      const cuentasData = await this.db.getAllAsync<CuentaFromDB>(
        "SELECT * FROM cuentas",
      );
      return cuentasData.map((cuenta) => this.mapCuentaFromDB(cuenta));
    } catch (error) {
      console.error("Error al obtener cuentas:", error);
      throw error;
    }
  }

  /**
   * Obtiene una cuenta por ID
   */
  async getCuentaById(id: string): Promise<CuentaItem | null> {
    try {
      const cuenta = await this.db.getFirstAsync<CuentaFromDB>(
        "SELECT * FROM cuentas WHERE id = ?",
        [id],
      );
      return cuenta ? this.mapCuentaFromDB(cuenta) : null;
    } catch (error) {
      console.error("Error al obtener cuenta:", error);
      throw error;
    }
  }

  /**
   * Crea una nueva cuenta
   */
  async createCuenta(cuenta: Omit<CuentaItem, "id">): Promise<CuentaItem> {
    try {
      const id = this.generateId();
      await this.db.runAsync(
        `INSERT INTO cuentas (id, title, username, description, iconName)
         VALUES (?, ?, ?, ?, ?)`,
        [
          id,
          cuenta.title,
          cuenta.username,
          cuenta.description || null,
          cuenta.iconName,
        ],
      );
      return { ...cuenta, id };
    } catch (error) {
      console.error("Error al crear cuenta:", error);
      throw error;
    }
  }

  /**
   * Actualiza una cuenta existente
   */
  async updateCuenta(id: string, cuenta: Partial<CuentaItem>): Promise<void> {
    try {
      const updates: string[] = [];
      const values: any[] = [];

      if (cuenta.title !== undefined) {
        updates.push("title = ?");
        values.push(cuenta.title);
      }
      if (cuenta.username !== undefined) {
        updates.push("username = ?");
        values.push(cuenta.username);
      }
      if (cuenta.description !== undefined) {
        updates.push("description = ?");
        values.push(cuenta.description);
      }
      if (cuenta.iconName !== undefined) {
        updates.push("iconName = ?");
        values.push(cuenta.iconName);
      }

      if (updates.length === 0) return;

      values.push(id);
      const query = `UPDATE cuentas SET ${updates.join(", ")} WHERE id = ?`;
      await this.db.runAsync(query, values);
    } catch (error) {
      console.error("Error al actualizar cuenta:", error);
      throw error;
    }
  }

  /**
   * Elimina una cuenta
   */
  async deleteCuenta(id: string): Promise<void> {
    try {
      await this.db.runAsync("DELETE FROM cuentas WHERE id = ?", [id]);
    } catch (error) {
      console.error("Error al eliminar cuenta:", error);
      throw error;
    }
  }

  /**
   * Verifica si existe una cuenta con el ID dado
   */
  async existsCuenta(id: string): Promise<boolean> {
    try {
      const result = await this.db.getFirstAsync<{ count: number }>(
        "SELECT COUNT(*) as count FROM cuentas WHERE id = ?",
        [id],
      );
      return (result?.count ?? 0) > 0;
    } catch (error) {
      console.error("Error al verificar existencia de cuenta:", error);
      throw error;
    }
  }

  /**
   * Mapea datos de DB al formato de la aplicación
   */
  private mapCuentaFromDB(cuenta: CuentaFromDB): CuentaItem {
    return {
      ...cuenta,
      iconName: cuenta.iconName as React.ComponentProps<any>["name"],
    };
  }

  /**
   * Genera un ID único
   */
  private generateId(): string {
    return uuidv4();
  }
}
