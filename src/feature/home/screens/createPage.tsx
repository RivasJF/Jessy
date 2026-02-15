import Container from "@/src/feature/home/components/Conteiner";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCreateCuenta } from "../../../services/hooks/useCreateCuenta";

type IconName = React.ComponentProps<typeof Feather>["name"];

const AVAILABLE_ICONS: IconName[] = [
  "lock",
  "mail",
  "user",
  "credit-card",
  "key",
  "shield",
  "server",
  "database",
];

export default function Create() {
  const navigation = useNavigation();
  const { loading, createCuenta } = useCreateCuenta();

  const [title, setTitle] = useState("");
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");
  const [selectedIcon, setSelectedIcon] = useState<IconName>("lock");

  const handleCreate = async () => {
    // Validar campos
    if (!title.trim()) {
      Alert.alert("Error", "El nombre de la cuenta es obligatorio");
      return;
    }

    if (!username.trim()) {
      Alert.alert("Error", "El usuario es obligatorio");
      return;
    }

    try {
      await createCuenta({
        title: title.trim(),
        username: username.trim(),
        description: description.trim(),
        iconName: selectedIcon,
      });

      Alert.alert("Éxito", "Cuenta creada correctamente", [
        {
          text: "OK",
          onPress: () => {
            // Limpia los campos
            setTitle("");
            setUsername("");
            setDescription("");
            setSelectedIcon("lock");
            // Vuelve a la pantalla anterior
            navigation.goBack();
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "No se pudo crear la cuenta");
    }
  };

  return (
    <Container style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Nueva Cuenta</Text>
        </View>

        <View style={styles.form}>
          {/* Campo: Nombre de la Cuenta */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Nombre de la Cuenta *</Text>
            <View style={styles.inputWrapper}>
              <Feather
                name="briefcase"
                size={18}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Ej: Gmail, Facebook, etc"
                placeholderTextColor="#666"
                value={title}
                onChangeText={setTitle}
                editable={!loading}
              />
            </View>
          </View>

          {/* Campo: Usuario */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Usuario *</Text>
            <View style={styles.inputWrapper}>
              <Feather
                name="user"
                size={18}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Tu usuario o email"
                placeholderTextColor="#666"
                value={username}
                onChangeText={setUsername}
                editable={!loading}
              />
            </View>
          </View>

          {/* Campo: Descripción */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Descripción (opcional)</Text>
            <View style={styles.inputWrapper}>
              <Feather
                name="edit-3"
                size={18}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder="Notas o detalles adicionales"
                placeholderTextColor="#666"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                editable={!loading}
              />
            </View>
          </View>

          {/* Selección de Icono */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Icono de la Cuenta</Text>
            <View style={styles.iconGrid}>
              {AVAILABLE_ICONS.map((icon) => (
                <TouchableOpacity
                  key={icon}
                  style={[
                    styles.iconButton,
                    selectedIcon === icon && styles.iconButtonActive,
                  ]}
                  onPress={() => setSelectedIcon(icon)}
                  disabled={loading}
                >
                  <Feather
                    name={icon}
                    size={24}
                    color={selectedIcon === icon ? "#10b981" : "#fff"}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Botones de Acción */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={[styles.buttonCancel, loading && styles.buttonDisabled]}
              onPress={() => navigation.goBack()}
              disabled={loading}
            >
              <Text style={styles.buttonTextCancel}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.buttonCreate, loading && styles.buttonDisabled]}
              onPress={handleCreate}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Feather name="plus" size={20} color="#fff" />
                  <Text style={styles.buttonText}>Crear Cuenta</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#181818",
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  form: {
    gap: 20,
  },
  formGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#333",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#fff",
    paddingVertical: 12,
  },
  textarea: {
    height: 100,
    textAlignVertical: "top",
    paddingVertical: 12,
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  iconButton: {
    width: "22%",
    aspectRatio: 1,
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#333",
  },
  iconButtonActive: {
    borderColor: "#10b981",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  buttonCancel: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#333",
  },
  buttonCreate: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#10b981",
    flexDirection: "row",
    gap: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonTextCancel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
