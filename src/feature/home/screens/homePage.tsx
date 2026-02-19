import { Feather } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import React, { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Card from "../components/Card";
import Container from "../components/Conteiner";
import { useCuentas } from "../hooks/useCuentas";

export default function Home() {
  const navigation = useNavigation();
  const { cuentas, loading, error, loadCuentas } = useCuentas();

  useFocusEffect(
    useCallback(() => {
      loadCuentas();
    }, [loadCuentas]),
  );

  if (loading) {
    return (
      <Container style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color="#10b981" />
        </View>
      </Container>
    );
  }

  if (error) {
    return (
      <Container style={styles.container}>
        <View style={styles.centerContent}>
          <Text>Error al cargar las cuentas</Text>
          <Text>{error}</Text>
        </View>
      </Container>
    );
  }

  const handleCardPress = (id: string) => {
    // Navega a la pantalla Info pasando la cuenta como parámetro
    navigation.navigate("Info", { id });
  };

  const handleCreateCuenta = () => {
    navigation.navigate("Create");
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
            onPress={() => handleCardPress(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.fabContainer}>
        <TouchableOpacity
          style={styles.fab}
          onPress={handleCreateCuenta}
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
    backgroundColor: "#181818",
    justifyContent: "flex-start",
    alignItems: "stretch",
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  fabContainer: {
    position: "absolute",
    right: 24,
    bottom: 32,
  },
  fab: {
    backgroundColor: "#10b981",
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
});
