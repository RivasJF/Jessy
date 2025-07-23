import Card from '@/components/Card';
import Container from '@/components/Conteiner';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

type CuentaItem = {
  id: string;
  title: string;
  username: string;
  description: string;
  icon: string;
  iconName: React.ComponentProps<typeof Feather>['name'];
};

export default function Home() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [cuentas, setCuentas] = useState<CuentaItem[]>([]);

  useEffect(() => {
    if (!db) { // <--- Si 'db' aún no está disponible, sal de aquí
    console.warn("Base de datos no disponible aún, saltando la carga.");
    return;
  }
    const fetchCuentas = async () => {
      try {
        const cuentasData = await db.getAllAsync<{
          id: string;
          title: string;
          username: string;
          description: string;
          icon: string;
        }>('SELECT * FROM cuentas');

        const cuentasConCampos: CuentaItem[] = cuentasData.map((cuenta) => ({
  ...cuenta,
  iconName: cuenta.icon as React.ComponentProps<typeof Feather>['name'],
}));

        setCuentas(cuentasConCampos);
      } catch (error) {
        console.error('Error al cargar las cuentas:', error);
      }
    };

    fetchCuentas();
  }, [db]);

const handleCardPress = (item: CuentaItem) => {
  router.push({
    pathname: `/(pocket)/[id]`,
    params: {
      id: item.id,
      title: item.title,
      username: item.username,
      description: item.description,
      iconName: item.iconName,
    },
  });
};

  return (
    <Container style={styles.container}>
      <FlatList
        data={cuentas}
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
    backgroundColor: '#181818',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  fabContainer: {
    position: 'absolute',
    right: 24,
    bottom: 32,
  },
  fab: {
    backgroundColor: '#10b981',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
});
