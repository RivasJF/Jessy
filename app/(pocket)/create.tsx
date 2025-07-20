import Card from '@/components/Card'
import Container from '@/components/Conteiner'
import { Feather } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

// Lista de iconos disponibles para seleccionar
const availableIcons = [
  'github', 'mail', 'facebook', 'twitter', 'instagram', 'linkedin', 
  'globe', 'user', 'lock', 'key', 'credit-card', 'dollar-sign',
  'phone', 'message-circle', 'camera', 'music', 'video', 'book'
]

export default function CreateTab() {
  const router = useRouter()
  const [selectedIcon, setSelectedIcon] = useState<string>('github')
  const [formData, setFormData] = useState({
    title: '',
    username: '',
    description: ''
  })

  const handleSave = () => {
    if (!formData.title.trim() || !formData.username.trim()) {
      Alert.alert('Error', 'Por favor completa al menos el título y username')
      return
    }
    
    // Aquí puedes agregar la lógica para guardar los datos
    Alert.alert('Éxito', 'Cuenta creada exitosamente', [
      { text: 'OK', onPress: () => router.back() }
    ])
  }

  return (
    <Container style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        
        {/* Preview de la tarjeta */}
        <View style={styles.previewSection}>
          <Text style={styles.sectionTitle}>Vista Previa</Text>
          <Card
                      title={formData.title || 'Título'}
                      username={formData.username || 'username'}
                      description={formData.description || 'Descripción'}
                      iconName={selectedIcon as any}
            />
        </View>

        {/* Selector de ícono */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seleccionar Ícono</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.iconScrollContainer}
          >
            {availableIcons.map((iconName) => (
              <TouchableOpacity
                key={iconName}
                style={[
                  styles.iconOption,
                  selectedIcon === iconName && styles.iconOptionSelected
                ]}
                onPress={() => setSelectedIcon(iconName)}
              >
                <Feather name={iconName as any} size={24} color={selectedIcon === iconName ? '#4f7cff' : '#666'} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Formulario */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Título *</Text>
            <TextInput
              style={styles.input}
              value={formData.title}
              onChangeText={(text) => setFormData({...formData, title: text})}
              placeholder="Ej: Gmail, Facebook, GitHub..."
              placeholderTextColor="#666"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Username *</Text>
            <TextInput
              style={styles.input}
              value={formData.username}
              onChangeText={(text) => setFormData({...formData, username: text})}
              placeholder="Ej: john.doe@gmail.com"
              placeholderTextColor="#666"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Descripción</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.description}
              onChangeText={(text) => setFormData({...formData, description: text})}
              placeholder="Ej: Cuenta de correo personal"
              placeholderTextColor="#666"
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* Botones */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => router.back()}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Guardar</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </Container>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#181818',
    justifyContent: 'flex-start',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  previewSection: {
    marginBottom: 32,
  },
  previewTextContainer: {
    flex: 1,
  },
  iconScrollContainer: {
    paddingHorizontal: 8,
    gap: 12,
  },
  iconOption: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    marginRight: 12, // Espacio entre iconos para el scroll horizontal
  },
  iconOptionSelected: {
    borderColor: '#4f7cff',
    backgroundColor: '#2d3748',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 16,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#666',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#10b981',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
})