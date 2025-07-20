import Button from '@/components/Button';
import Container from '@/components/Conteiner';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = () => {
    login();
    router.replace('/(pocket)'); // o directamente '/(app)' si tienes una ruta principal
  };
  return (
    <Container>
      <Text style={styles.text}>Login Page</Text>
      <Button title="Iniciar sesión" onPress={handleLogin} />
      <Link href={'/(auth)/register'}>Register</Link>
    </Container>
  )
}

const styles = StyleSheet.create({
  text: {
    fontSize: 34,
    fontWeight: 'bold',
  }
})