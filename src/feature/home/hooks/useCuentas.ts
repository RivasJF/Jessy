import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { CuentasRepository } from "../../../services/repositories/CuentasRepository";
import { CuentaItem } from "../../../services/types/database.types";

export function useCuentas() {
  const db = useSQLiteContext();
  const [cuentas, setCuentas] = useState<CuentaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const repository = new CuentasRepository(db);

  /**
   * Carga todas las cuentas
   */
  const loadCuentas = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await repository.getAllCuentas();
      setCuentas(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
      //console.error("Error cargando cuentas:", message);
    } finally {
      setLoading(false);
    }
  }, [db]);

  // Carga las cuentas al montar el componente
  useEffect(() => {
    loadCuentas();
  }, [loadCuentas]);

  return {
    cuentas,
    loading,
    error,
    loadCuentas,
  };
}
