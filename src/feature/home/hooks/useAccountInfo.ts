import { CuentasRepository } from "@/src/services/repositories/CuentasRepository";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { CuentaItem } from "../../../services/types/database.types";

export function useAccountInfo(cuentaId: string) {
  const db = useSQLiteContext();
  const [account, setAccount] = useState<CuentaItem>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const repository = new CuentasRepository(db);

  /**
   * Carga y desencripta los campos adicionales de una cuenta
   */
  const loadAccountInfo = useCallback(
    async (id: string) => {
      try {
        setLoading(true);
        setError(null);

        const data = await repository.getCuentaById(id);
        if (!data) {
          throw new Error("Cuenta no encontrada");
        }
        setAccount(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Error desconocido";
        setError(message);
        console.error("Error cargando cuentas:", message);
      } finally {
        setLoading(false);
      }
    },
    [db],
  );

  // Carga campos cuando cuentaId cambia
  useEffect(() => {
    if (cuentaId) {
      loadAccountInfo(cuentaId);
    }
  }, [cuentaId, loadAccountInfo]);

  return {
    account,
    loading,
    error,
    loadAccountInfo,
  };
}
