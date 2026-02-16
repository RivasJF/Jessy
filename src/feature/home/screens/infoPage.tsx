import Container from "@/src/feature/home/components/Conteiner";
import { decryptData } from "@/src/shared/util/encript";
import { Feather } from "@expo/vector-icons";
import Clipboard from "@react-native-clipboard/clipboard";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import React, { useCallback, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { CuentaItem } from "../types/CuentaItem";
import {
  AdditionalField,
  fieldTypeDetails,
  fieldTypesHash,
} from "../types/Info.type";

export default function CardDetail() {
  const navigation = useNavigation();
  const db = useSQLiteContext();
  const [visibleFields, setVisibleFields] = useState<{
    [key: number]: boolean;
  }>({});
  const [additionalFields, setAdditionalFields] = useState<AdditionalField[]>(
    [],
  );

  // Obtener los parámetros pasados desde la pantalla Home (React Navigation)
  const route = useRoute();
  const { cuenta } = (route.params ?? {}) as { cuenta: CuentaItem };
  const { id, title, username, description } = cuenta;
  const iconName = cuenta.iconName as
    | React.ComponentProps<typeof Feather>["name"]
    | undefined;

  // Si no se reciben los parámetros, muestra un mensaje de error o un estado de carga.
  if (!id || !title) {
    return (
      <Container style={styles.container}>
        <View style={styles.errorContainer}>
          <Feather name="alert-circle" size={64} color="#ef4444" />
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorDescription}>
            No se encontraron los datos de la cuenta
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Regresar</Text>
          </TouchableOpacity>
        </View>
      </Container>
    );
  }
  useFocusEffect(
    useCallback(() => {
      if (!id) return;
      const fetchFields = async () => {
        try {
          const campos = await db.getAllAsync<AdditionalField>(
            "SELECT type, value FROM campos_adicionales WHERE cuenta_id = ?",
            [id],
          );
          for (const campo of campos) {
            if (fieldTypesHash.includes(campo.type)) {
              campo.value = await decryptData(campo.value);
            }
          }
          setAdditionalFields(campos);
        } catch (error) {
          console.warn("Error al cargar campos adicionales:", error);
        }
      };
      fetchFields();
    }, [db]),
  );

  const handleCopy = (value: string, label: string) => {
    Clipboard.setString(value);
  };

  const toggleFieldVisibility = (index: number) => {
    setVisibleFields((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleEdit = () => {
    // Navegación a la pantalla de edición (create.tsx) pasando los datos actuales
    // Usamos React Navigation: navegamos a la pantalla Create pasando los parámetros
    // Nota: Asegúrate de que la pantalla Create soporte recibir estos params para edición.
    // navigation.navigate("Create", {
    //   id,
    //   title,
    //   username,
    //   description,
    //   iconName,
    //   additionalFields: JSON.stringify(additionalFields),
    // } as any);
    console.warn("Route create");
  };

  const handleDelete = async () => {
    Alert.alert(
      "Eliminar cuenta",
      "¿Estás seguro de que quieres eliminar esta cuenta?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              // CAMBIO CLAVE AQUÍ: Realiza la operación de eliminación real
              await db.runAsync("DELETE FROM cuentas WHERE id = ?;", [id]);

              Alert.alert("Éxito", "Cuenta eliminada correctamente.", [
                { text: "OK", onPress: () => navigation.goBack() }, // Regresa a la pantalla anterior (Home)
              ]);
            } catch (err) {
              console.error("Error al eliminar la cuenta:", err);
              Alert.alert(
                "Error",
                "No se pudo eliminar la cuenta. Consulta la consola para más detalles.",
              );
            }
          },
        },
      ],
    );
  };

  return (
    <>
      {/* <Stack.Screen options={{ title: title || "Detalle" }} /> */}

      <Container style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header con ícono principal */}
          <View style={styles.headerSection}>
            <View style={styles.iconContainer}>
              {iconName && (
                <Feather name={iconName} size={48} color="#4f7cff" />
              )}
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
                <View style={styles.valueContainer}>
                  <Text
                    style={styles.infoValueText}
                    numberOfLines={0}
                    ellipsizeMode="tail"
                  >
                    {username}
                  </Text>
                  <TouchableOpacity
                    style={styles.copyButton}
                    //DEBE COPIAR EL USERNAME
                    onPress={() => handleCopy(username, "Usuario")}
                  >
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
                  <Text style={styles.infoValueText} numberOfLines={0}>
                    {description}
                  </Text>
                </View>
              )}

              <View style={styles.infoRow}>
                <View style={styles.infoLabelContainer}>
                  <Feather name="calendar" size={18} color="#10b981" />
                  <Text style={styles.infoLabel}>Creado</Text>
                </View>
                <Text style={styles.infoValueText}>
                  {new Date().toLocaleDateString("es-ES")}
                </Text>
              </View>
            </View>
          </View>

          {/* Sección de Campos Adicionales */}
          {additionalFields.length > 0 && (
            <View style={styles.additionalInfoSection}>
              <Text style={styles.sectionTitle}>Detalles Adicionales</Text>
              <View style={styles.infoCard}>
                {additionalFields.map((field, index) => {
                  const details = fieldTypeDetails[field.type] || {
                    label: field.type,
                    icon: "help-circle",
                  };
                  const isSecure =
                    field.type === "password" ||
                    field.type === "pin" ||
                    field.type === "code";
                  const isVisible = visibleFields[index];
                  const displayValue =
                    isSecure && !isVisible ? "••••••••" : field.value;

                  return (
                    <View style={styles.infoRow} key={index}>
                      <View style={styles.infoLabelContainer}>
                        <Feather
                          name={details.icon}
                          size={18}
                          color="#10b981"
                        />
                        <Text style={styles.infoLabel}>{details.label}</Text>
                      </View>
                      <View style={styles.valueContainer}>
                        <Text
                          style={[
                            styles.infoValueText,
                            field.type === "note" && styles.noteText,
                          ]}
                          numberOfLines={field.type === "note" ? 0 : 1}
                          ellipsizeMode="tail"
                        >
                          {displayValue}
                        </Text>
                        <View style={styles.fieldActions}>
                          {isSecure && (
                            <TouchableOpacity
                              style={styles.copyButton}
                              onPress={() => toggleFieldVisibility(index)}
                            >
                              <Feather
                                name={isVisible ? "eye-off" : "eye"}
                                size={16}
                                color="#666"
                              />
                            </TouchableOpacity>
                          )}
                          <TouchableOpacity
                            style={styles.copyButton}
                            onPress={() =>
                              handleCopy(field.value, details.label)
                            }
                          >
                            <Feather name="copy" size={16} color="#666" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          )}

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
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#181818",
    justifyContent: "flex-start",
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 5,
    paddingBottom: 40,
    flexGrow: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  errorTitle: {
    color: "#ef4444",
    fontSize: 24,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
  },
  errorDescription: {
    color: "#666",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: "#10b981",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 32,
    paddingTop: 20,
    paddingHorizontal: 5,
  },
  iconContainer: {
    backgroundColor: "#2a2a2a",
    borderRadius: 40,
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#3a3a3a",
  },
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
  },
  infoSection: {
    marginBottom: 32,
    paddingHorizontal: 0,
  },
  infoCard: {
    backgroundColor: "#2a2a2a",
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: "#3a3a3a",
    marginHorizontal: 0,
    width: "100%",
  },
  infoRow: {
    marginBottom: 20,
    width: "100%",
  },
  infoLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    flexShrink: 0,
  },
  infoLabel: {
    color: "#10b981",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  valueContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    width: "100%",
    flexWrap: "nowrap",
  },
  infoValueText: {
    color: "#e0e0e0",
    fontSize: 18,
    fontWeight: "500",
    flex: 1,
    lineHeight: 24,
    marginRight: 8,
    minWidth: 0, // Permite que el texto se contraiga
  },
  noteText: {
    fontStyle: "italic",
    color: "#b0b0b0",
  },
  copyButton: {
    padding: 8,
    flexShrink: 0,
    minWidth: 32,
    minHeight: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  fieldActions: {
    flexDirection: "row",
    flexShrink: 0,
    alignItems: "flex-start",
  },
  additionalInfoSection: {
    marginBottom: 32,
  },
  actionsSection: {
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 8,
    minWidth: 0, // Permite que los botones se contraigan
  },
  editButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#4f7cff",
  },
  editButtonText: {
    color: "#4f7cff",
    fontSize: 16,
    fontWeight: "600",
  },
  deleteButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#ef4444",
  },
  deleteButtonText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "600",
  },
});
