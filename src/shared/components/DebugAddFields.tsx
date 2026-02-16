import { useSQLiteContext } from "expo-sqlite";
import React from "react";
import { Alert, Button, StyleSheet, View } from "react-native";
import { encryptData } from "../util/encript";

export function DebugAddFields() {
  const db = useSQLiteContext();

  const handleAddFields = async () => {
    try {
      // Agregar 2 campos adicionales ENCRIPTADOS usando SecureStore
      // Campo 1: Password
      const encryptedPassword = await encryptData("MySecurePassword123");
      await db.runAsync(
        `INSERT INTO campos_adicionales (cuenta_id, type, value) VALUES (?, ?, ?)`,
        [1, "password", encryptedPassword],
      );

      // Campo 2: PIN
      const encryptedPin = await encryptData("1234");
      await db.runAsync(
        `INSERT INTO campos_adicionales (cuenta_id, type, value) VALUES (?, ?, ?)`,
        [1, "pin", encryptedPin],
      );

      Alert.alert(
        "✅ Éxito",
        "Se agregaron 2 campos adicionales encriptados a la cuenta ID 1:\n- Password: MySecurePassword123\n- PIN: 1234\n\n(Datos encriptados con clave segura)",
      );
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("❌ Error", `${error}`);
    }
  };

  return (
    <View style={styles.container}>
      <Button
        title="Agregar 2 additional fields a cuenta ID 1"
        onPress={handleAddFields}
        color="#10b981"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    marginBottom: 20,
  },
});
