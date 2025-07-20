import Container from '@/components/Conteiner'
import { Feather } from '@expo/vector-icons'
import { Stack, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function CardDetail() {
  // Obtener los parámetros pasados desde la pantalla Home
  const { id, title, username, description, iconName } = useLocalSearchParams<{
    id: string
    title: string
    username: string
    description: string
    iconName: React.ComponentProps<typeof Feather>['name']
  }>()

  // Si no se reciben los parámetros, muestra un mensaje de error o un estado de carga.
  if (!id || !title) {
    return (
      <Container style={styles.container}>
        <Text style={styles.title}>Cargando...</Text>
        <Text style={styles.description}>O no se encontraron los datos.</Text>
      </Container>
    )
  }

  return (
    <>
      {/* Configura dinámicamente el título de la cabecera */}
      <Stack.Screen options={{ title: title || 'Detalle'}} />

      <Container style={styles.container}>

        <View style={styles.content}>
          {iconName && <Feather name={iconName} size={80} color="#2bb77aff" style={styles.icon} />}
          <Text style={styles.title}> {title} (ID: {id}) </Text>
          <Text style={styles.username}> {username} </Text>
          <Text style={styles.description}> {description} </Text>
        </View>

      </Container>

    </>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#222222',
    padding: 20,
    justifyContent: 'flex-start',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: 20,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  username: {
    color: '#4e94c9ff',
    fontSize: 20,
    textAlign: 'center',
  },
  description: {
    color: '#ccc',
    fontSize: 18,
    textAlign: 'center',
  },
})