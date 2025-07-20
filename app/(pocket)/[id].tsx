import Container from '@/components/Conteiner'
import { Feather } from '@expo/vector-icons'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React from 'react'
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function CardDetail() {
  const router = useRouter()
  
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
        <View style={styles.errorContainer}>
          <Feather name="alert-circle" size={64} color="#ef4444" />
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorDescription}>No se encontraron los datos de la cuenta</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Regresar</Text>
          </TouchableOpacity>
        </View>
      </Container>
    )
  }

  const handleCopyUsername = () => {
    // Aquí puedes agregar lógica para copiar al portapapeles
    Alert.alert('Copiado', 'Username copiado al portapapeles')
  }

  const handleEdit = () => {
    // Navegación a pantalla de edición (cuando la implementes)
    Alert.alert('Editar', 'Funcionalidad de edición próximamente')
  }

  const handleDelete = () => {
    Alert.alert(
      'Eliminar cuenta',
      '¿Estás seguro de que quieres eliminar esta cuenta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: () => {
            // Aquí agregarías la lógica para eliminar
            Alert.alert('Eliminado', 'Cuenta eliminada exitosamente', [
              { text: 'OK', onPress: () => router.back() }
            ])
          }
        }
      ]
    )
  }

  return (
    <>
      <Stack.Screen options={{ title: title || 'Detalle',}} />

      <Container style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Header con ícono principal */}
          <View style={styles.headerSection}>
            <View style={styles.iconContainer}>
              {iconName && <Feather name={iconName} size={48} color="#4f7cff" />}
            </View>
          </View>

          {/* Información principal */}
          <View style={styles.infoSection}>
            <View style={styles.infoCard}>

              <View style={styles.infoRow}>
                <View style={styles.infoLabelContainer}>
                  <Feather name="user" size={18} color="#10b981" />
                  <Text style={styles.infoLabel}>Usuario</Text>
                </View>
                <View style={styles.usernameContainer}>
                  <Text style={styles.username}>{username}</Text>
                  <TouchableOpacity style={styles.copyButton}onPress={handleCopyUsername}>
                    <Feather name="copy" size={16} color="#666" />
                  </TouchableOpacity>
                </View>
              </View>

              {description && (
                <View style={styles.infoRow}>
                  <View style={styles.infoLabelContainer}>
                    <Feather name="info" size={18} color="#10b981" />
                    <Text style={styles.infoLabel}>Descripción</Text>
                  </View>
                  <Text style={styles.description}>{description}</Text>
                </View>
              )}

              <View style={styles.infoRow}>
                <View style={styles.infoLabelContainer}>
                  <Feather name="calendar" size={18} color="#10b981" />
                  <Text style={styles.infoLabel}>Creado</Text>
                </View>
                <Text style={styles.dateText}>
                  {new Date().toLocaleDateString('es-ES')}
                </Text>
              </View>
              
            </View>
          </View>

          {/* Acciones rápidas */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Acciones</Text>
            <View style={styles.actionButtons}>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.editButton]}
                onPress={handleEdit}
              >
                <Feather name="edit-2" size={20} color="#4f7cff" />
                <Text style={styles.editButtonText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionButton, styles.deleteButton]}
                onPress={handleDelete}
              >
                <Feather name="trash-2" size={20} color="#ef4444" />
                <Text style={styles.deleteButtonText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </Container>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#181818',
    justifyContent: 'flex-start',
  },
  scrollContent: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    paddingBottom: 40,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  errorTitle: {
    color: '#ef4444',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  errorDescription: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
    paddingTop: 20,
    paddingHorizontal: 5,
  },
  iconContainer: {
    backgroundColor: '#2a2a2a',
    borderRadius: 40,
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  infoSection: {
    marginBottom: 32,
    paddingHorizontal: 0,
  },
  infoCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    marginHorizontal: 0,
  },
  infoRow: {
    marginBottom: 20,
  },
  infoLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  usernameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  username: {
    color: '#5a9fd4',
    fontSize: 18,
    fontWeight: '500',
    flex: 1,
  },
  copyButton: {
    padding: 8,
  },
  description: {
    color: '#b0b0b0',
    fontSize: 16,
    lineHeight: 22,
  },
  dateText: {
    color: '#b0b0b0',
    fontSize: 16,
  },
  actionsSection: {
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  editButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#4f7cff',
  },
  editButtonText: {
    color: '#4f7cff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  deleteButtonText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
  },
})