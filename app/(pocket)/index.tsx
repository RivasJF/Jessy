import Button from '@/components/Button';
import Container from '@/components/Conteiner';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';

export default function Home() {
    const router = useRouter();
  
  return (
    <Container>
      <Text style={styles.text}>Home Page</Text>
      <Button title="Create" onPress={() => router.push('/(pocket)/create')} />
    </Container>
  )
}

const styles = StyleSheet.create({
  text: {
    color: '#000',
    fontSize: 34,
    fontWeight: 'bold',
  }
})