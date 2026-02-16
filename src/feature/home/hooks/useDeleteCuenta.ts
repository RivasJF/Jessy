import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";

export function useDeleteCuenta() {
  const db = useSQLiteContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Elimina una cuenta por su ID
   * También elimina sus campos adicionales asociados
   */
  const deleteCuenta = useCallback(
    async (cuentaId: string) => {
      if (!cuentaId) {
        throw new Error("ID de cuenta requerido");
      }

      try {
        setLoading(true);
        setError(null);

        // Primero elimina los campos adicionales
        await db.runAsync(
          "DELETE FROM campos_adicionales WHERE cuenta_id = ?",
          [cuentaId]
        );

        // Luego elimina la cuenta
        await db.runAsync("DELETE FROM cuentas WHERE id = ?", [cuentaId]);

        return true;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Error desconocido";
        setError(message);
        console.error("Error al eliminar cuenta:", message);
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
    deleteCuenta,
  };
}
