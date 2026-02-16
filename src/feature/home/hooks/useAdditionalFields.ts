import { decryptData } from "@/src/shared/util/encript";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { AdditionalField, fieldTypesHash } from "../types/Info.type";

export function useAdditionalFields(cuentaId?: string) {
  const db = useSQLiteContext();
  const [additionalFields, setAdditionalFields] = useState<AdditionalField[]>(
    [],
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carga y desencripta los campos adicionales de una cuenta
   */
  const loadAdditionalFields = useCallback(
    async (id: string) => {
      if (!id) {
        setAdditionalFields([]);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const campos = await db.getAllAsync<AdditionalField>(
          "SELECT type, value FROM campos_adicionales WHERE cuenta_id = ?",
          [id],
        );

        // Desencripta los campos que lo requieren
        for (const campo of campos) {
          if (fieldTypesHash.includes(campo.type)) {
            campo.value = await decryptData(campo.value);
          }
        }

        setAdditionalFields(campos);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Error desconocido";
        setError(message);
        console.warn("Error al cargar campos adicionales:", message);
      } finally {
        setLoading(false);
      }
    },
    [db],
  );

  // Carga campos cuando cuentaId cambia
  useEffect(() => {
    if (cuentaId) {
      loadAdditionalFields(cuentaId);
    }
  }, [cuentaId, loadAdditionalFields]);

  return {
    additionalFields,
    loading,
    error,
    loadAdditionalFields,
  };
}
