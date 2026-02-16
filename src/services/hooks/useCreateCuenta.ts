/**
 * Hook personalizado para crear una nueva cuenta
 */

import { useCallback, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { CuentasRepository } from "../repositories/CuentasRepository";
import { CuentaItem } from "../types/database.types";

export function useCreateCuenta() {
  const db = useSQLiteContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const repository = new CuentasRepository(db);

  /**
   * Crea una nueva cuenta
   */
  const createCuenta = useCallback(
    async (cuenta: Omit<CuentaItem, "id">) => {
      try {
        setLoading(true);
        setError(null);

        // Validar que los campos obligatorios estén presentes
        if (!cuenta.title || !cuenta.username || !cuenta.iconName) {
          throw new Error("Todos los campos son obligatorios");
        }

        const newCuenta = await repository.createCuenta(cuenta);
        return newCuenta;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Error desconocido";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [db]
  );

  return {
    loading,
    error,
    createCuenta,
  };
}
