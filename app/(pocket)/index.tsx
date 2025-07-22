import Card from '@/components/Card';
import Container from '@/components/Conteiner';
import { mockData, MockDataItem } from '@/mockData';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  const handleCardPress = (item: MockDataItem) => {
    router.push({
      pathname: `/(pocket)/[id]`,
      params: { 
        ...item,
        // Convertimos el array de objetos a un string para poder pasarlo como parámetro
        additionalFields: JSON.stringify(item.additionalFields)
      },
    });
  };

  return (
    <Container style={styles.container}>
      
      {/* Lista de tarjetas */}
      <FlatList
        data={mockData}
        renderItem={({ item }) => (
          <Card
            title={item.title}
            username={item.username}
            description={item.description}
            iconName={item.iconName}
            onPress={() => handleCardPress(item)}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Botón flotante mejorado */}
      <View style={styles.fabContainer}>
        <TouchableOpacity 
          style={styles.fab} 
          onPress={() => router.push('/(pocket)/create')}
          activeOpacity={0.8}
        >
          <Feather name="plus" size={28} color="#ffffff" />
        </TouchableOpacity>
      </View>
      
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#181818', // Fondo más oscuro para mayor contraste
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  listContent: {
    padding: 20,
    paddingBottom: 100, // Mayor espacio para el FAB
  },
  fabContainer: {
    position: 'absolute',
    right: 24, // Más separado del borde
    bottom: 32, // Más elevado del borde inferior
  },
  fab: {
    backgroundColor: '#10b981', // Mismo verde del botón logout para consistencia
    width: 64, // Ligeramente más grande
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    // Sombra mejorada
    shadowColor: '#10b981',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    // Borde sutil para mejor definición
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});