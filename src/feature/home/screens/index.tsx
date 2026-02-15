import Button from "@/components/Button";
import Container from "@/components/Conteiner";
import { useAuth } from "@/src/context/AuthContext";
import * as SecureStore from "expo-secure-store";
import { StyleSheet, Text } from "react-native";
const PASSWORD_KEY = "app_password";

export default function Index() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await SecureStore.deleteItemAsync(PASSWORD_KEY);
      logout();
      return true;
    } catch (error) {
      console.error("Error al borrar contraseña:", error);
      return false;
    }
  };

  return (
    <Container style={{ backgroundColor: "#222222" }}>
      <Text style={styles.text}> Hello world! </Text>
      <Button title="Logout" onPress={handleLogout} />
    </Container>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
  },
});
