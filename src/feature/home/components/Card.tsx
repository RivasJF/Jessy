import { Feather } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

// Definimos los tipos para las props del componente
type CardProps = {
  title: string
  username: string
  description: string
  iconName: React.ComponentProps<typeof Feather>['name']
  onPress?: () => void
  // Opcional: permitir personalizar el color del ícono
  iconColor?: string
}

export default function Card({ 
  title, 
  username, 
  description, 
  iconName, 
  onPress,
  iconColor = "#4f7cff"
}: CardProps) {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress} 
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <Feather name={iconName} size={28} color={iconColor} />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.username}>{username}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {/* Indicador visual de que es clickeable */}
      <View style={styles.arrowContainer}>
        <Feather name="chevron-right" size={20} color="#666" />
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a3a',
    // Sombra mejorada para iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    // Sombra para Android
    elevation: 6,
  },
  iconContainer: {
    marginRight: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    // Sombra suave para el contenedor del ícono
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  textContainer: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  username: {
    color: '#5a9fd4',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  description: {
    color: '#b0b0b0',
    fontSize: 14,
    lineHeight: 18,
    opacity: 0.9,
  },
  arrowContainer: {
    opacity: 0.6,
  },
})