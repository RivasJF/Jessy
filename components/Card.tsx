import { Feather } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

// Definimos los tipos para las props del componente
type CardProps = {
  title: string
  username: string
  description: string
  // Usamos React.ComponentProps para obtener los nombres de los íconos de Feather de forma segura
  iconName: React.ComponentProps<typeof Feather>['name']
  onPress?: () => void
}

export default function Card({ title, username, description, iconName, onPress }: CardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>

      <View style={styles.iconContainer}>
        <Feather name={iconName} size={24} color="#2bb77aff" />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}> {title} </Text>
        <Text style={styles.username}> {username} </Text>
        <Text style={styles.description}> {description} </Text>
      </View>

    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#333333',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    // Sombra para Android
    elevation: 4,
  },
  iconContainer: {
    marginRight: 16,
  },
  textContainer: {
    flex: 1, // Permite que el texto ocupe el espacio restante
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  username: {
    color: '#4e94c9ff',
    fontSize: 18,
  },
  description: {
    color: '#ccc',
    fontSize: 14,
  },
})