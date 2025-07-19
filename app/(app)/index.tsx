import Button from "@/components/Button";
import Container from "@/components/Conteiner";
import { useRouter } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function Index() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  return (
    <Container style={{backgroundColor: '#222222'}}>
      <Text style={styles.text}> Hello world! </Text>
      <Button title="Logout" onPress={handleLogout} />
    </Container>
  );
}

const styles = StyleSheet.create({
  text: {
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
  }
});
