import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import React, { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import Card from "../components/Card";
import Container from "../components/Conteiner";
import { CuentaFromDB, CuentaItem } from "../types/typesDb";

export default function Home() {
  const db = useSQLiteContext();
  const [cuentas, setCuentas] = useState<CuentaItem[]>([]);

  // useEffect(() => {
  //   const fetchCuentas = async () => {
  //     if (!db) {
  //       return;
  //     }
  //     try {
  //       const cuentasData = await db.getAllAsync<CuentaFromDB>(
  //         "SELECT * FROM cuentas",
  //       );
  //       const typedCuentas: CuentaItem[] = cuentasData.map((cuenta) => ({
  //         ...cuenta,
  //         iconName: cuenta.iconName as React.ComponentProps<
  //           typeof Feather
  //         >["name"],
  //       }));

  //       setCuentas(typedCuentas);
  //     } catch (error) {
  //       console.info("Error al cargar las cuentas:");
  //     }
  //   };

  //   fetchCuentas();
  // }, [db]);

  useFocusEffect(
    useCallback(() => {
      const fetchCuentas = async () => {
        if (!db) {
          return;
        }
        try {
          const cuentasData = await db.getAllAsync<CuentaFromDB>(
            "SELECT * FROM cuentas",
          );
          const typedCuentas: CuentaItem[] = cuentasData.map((cuenta) => ({
            ...cuenta,
            iconName: cuenta.iconName as React.ComponentProps<
              typeof Feather
            >["name"],
          }));
          setCuentas(typedCuentas);
        } catch (error) {
          console.info("Error al cargar las cuentas:");
        }
      };

      fetchCuentas();
    }, [db]),
  );

  const handleCardPress = (item: CuentaItem) => {
    // router.push({
    //   pathname: `/(pocket)/[id]`,
    //   params: {
    //     id: item.id,
    //     title: item.title,
    //     username: item.username,
    //     description: item.description,
    //     iconName: item.iconName,
    //   },
    // });
    Alert.alert("Hello");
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
          onPress={() => Alert.alert("cambiar a create")}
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
