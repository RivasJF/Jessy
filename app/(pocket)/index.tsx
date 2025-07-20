import Card from '@/components/Card';
import Container from '@/components/Conteiner';
import { mockData, MockDataItem } from '@/mockData';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  {/* Función para manejar el toque en una tarjeta */}
  const handleCardPress = (item: MockDataItem) => {
    router.push({
      pathname: `/(pocket)/[id]`,
      params: { ...item },
    });
  };

  return (
    <Container style={styles.container}>

      {/* Lista de tarjetas */}
      <FlatList
        data={mockData}
        renderItem={ ({ item }) => (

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
      />

      {/* Botón flotante */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={() => router.push('/(pocket)/create')}>
          <Feather name="plus" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#222222',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  listContent: {
    padding: 20,
    paddingBottom: 80, // Espacio para que el FAB no tape el último elemento
  },
  fabContainer: {
    position: 'absolute',
    right: 20,
    bottom: 20,
  },
  fab: {
    backgroundColor: '#2bb77aff',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});