import Card from "@/components/Card";
import Container from "@/components/Conteiner";
import { encryptData } from "@/src/shared/util/encript";
import { Feather } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useRef, useState } from "react"; // Import useRef
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Importaciones para UUID
import "react-native-get-random-values"; // Importa esto al principio de tu archivo si necesitas UUIDs
import { v4 as uuidv4 } from "uuid"; // Para generar IDs únicos
import {
  availableIcons,
  fieldTypes,
  fieldTypesHash,
} from "../types/Create.types";

export default function CreateTab() {
  const navigation = useNavigation();
  const route = useRoute();
  const db = useSQLiteContext();
  const params = (route.params ?? {}) as any; // Get parameters

  const [selectedIcon, setSelectedIcon] = useState<string>("github");
  const [formData, setFormData] = useState({
    title: "",
    username: "",
    description: "",
  });

  // Estado para campos adicionales
  const [additionalFields, setAdditionalFields] = useState<
    Array<{
      id: string;
      type: string;
      value: string;
    }>
  >([]);

  // Estado para controlar la visibilidad de campos sensibles
  const [visibleFields, setVisibleFields] = useState<{
    [key: string]: boolean;
  }>({});

  // Estado para mostrar selector de tipo de campo
  const [showFieldTypeSelector, setShowFieldTypeSelector] = useState(false);

  // Add a ref to track if the component has been initialized from params
  const isInitialized = useRef(false);

  // Use useEffect to populate form if editing
  useEffect(() => {
    // Only run this effect if params.id exists and it hasn't been initialized yet
    // or if params.id changes (meaning we're loading a different card for edit)
    if (params.id && !isInitialized.current) {
      setFormData({
        title: (params.title as string) || "",
        username: (params.username as string) || "",
        description: (params.description as string) || "",
      });
      setSelectedIcon((params.iconName as string) || "github");

      if (params.additionalFields) {
        try {
          const parsedFields = JSON.parse(
            params.additionalFields as string,
          ).map((field: any, index: number) => ({
            // Usa el ID existente de la base de datos (que ya debería ser un UUID)
            // Si por alguna razón un campo inicial no tiene ID, se le asigna uno estable.
            id: field.id || `initial-field-${index}`, // Stable ID for initial parse
            type: field.type,
            value: field.value,
          }));
          setAdditionalFields(parsedFields);
        } catch (e) {
          console.error("Error parsing additional fields from params:", e);
        }
      }
      isInitialized.current = true; // Mark as initialized
    } else if (!params.id && isInitialized.current) {
      // If navigating to /create without an ID (new creation) after an edit,
      // reset the form and initialization flag for a clean slate.
      isInitialized.current = false;
      setFormData({ title: "", username: "", description: "" });
      setSelectedIcon("github");
      setAdditionalFields([]);
      setVisibleFields({});
      setShowFieldTypeSelector(false);
    }
  }, [
    params.id,
    params.title,
    params.username,
    params.description,
    params.iconName,
    params.additionalFields,
  ]); // Dependencies: all params that influence initial state

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.username.trim()) {
      Alert.alert("Error", "Por favor completa al menos el título y username");
      return;
    }

    const isEditing = !!params.id;
    // Utiliza uuidv4() para generar un ID único para nuevas cuentas
    const currentAccountId = isEditing
      ? Array.isArray(params.id)
        ? params.id[0]
        : params.id
      : uuidv4(); // <-- CAMBIO AQUÍ: Usa uuidv4() para nuevas cuentas

    try {
      await db.runAsync("PRAGMA foreign_keys = ON;");

      if (isEditing) {
        // 📝 Actualiza cuenta existente
        await db.runAsync(
          `UPDATE cuentas SET title = ?, username = ?, description = ?, iconName = ? WHERE id = ?`, // Asegúrate de que la columna se llama 'iconName'
          [
            formData.title,
            formData.username,
            formData.description,
            selectedIcon,
            currentAccountId,
          ],
        );
      } else {
        // 🆕 Inserta nueva cuenta
        await db.runAsync(
          `INSERT INTO cuentas (id, title, username, description, iconName)
         VALUES (?, ?, ?, ?, ?)`, // Asegúrate de que la columna se llama 'iconName'
          [
            currentAccountId,
            formData.title,
            formData.username,
            formData.description,
            selectedIcon,
          ],
        );
      }

      // --- CAMBIO CLAVE AQUÍ ---
      // Paso 1: Obtener los IDs de los campos adicionales que están actualmente en el formulario
      const currentFieldIds = new Set(
        additionalFields.map((field) => field.id),
      );

      // Paso 2: Eliminar campos adicionales de la base de datos que ya no están en el formulario
      // Esto es crucial para manejar la eliminación de campos
      const existingDbFields = await db.getAllAsync<{ id: string }>(
        "SELECT id FROM campos_adicionales WHERE cuenta_id = ?",
        [currentAccountId],
      );
      for (const dbField of existingDbFields) {
        if (!currentFieldIds.has(dbField.id)) {
          await db.runAsync("DELETE FROM campos_adicionales WHERE id = ?", [
            dbField.id,
          ]);
        }
      }

      // Paso 3: Insertar o actualizar campos adicionales
      const validFields = additionalFields.filter(
        (field) => field.value.trim() !== "",
      );
      for (const field of validFields) {
        // Usar INSERT OR REPLACE INTO para manejar tanto la inserción como la actualización
        // Si el id ya existe, lo reemplaza (actualiza). Si no existe, lo inserta.
        if (fieldTypesHash.includes(field.type)) {
          field.value = await encryptData(field.value);
        }
        await db.runAsync(
          `INSERT OR REPLACE INTO campos_adicionales (id, cuenta_id, type, value)
         VALUES (?, ?, ?, ?)`,
          [field.id, currentAccountId, field.type, field.value],
        );
      }

      Alert.alert("Éxito", isEditing ? "Cuenta actualizada" : "Cuenta creada", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      console.error("Error al guardar:", err);
      Alert.alert(
        "Error",
        "No se pudo guardar la cuenta. Consulta la consola para más detalles.",
      );
    }
  };

  const addAdditionalField = (fieldType: (typeof fieldTypes)[0]) => {
    const newField = {
      id: uuidv4(), // <-- CAMBIO AQUÍ: Usa uuidv4() para nuevos campos adicionales
      type: fieldType.key,
      value: "",
    };

    setAdditionalFields([...additionalFields, newField]);
    setShowFieldTypeSelector(false);
  };

  const updateAdditionalField = (id: string, value: string) => {
    setAdditionalFields((prev) =>
      prev.map((item) => (item.id === id ? { ...item, value } : item)),
    );
  };

  const removeAdditionalField = (id: string) => {
    setAdditionalFields((prev) => prev.filter((item) => item.id !== id));
    // Clear visibility state for this field
    setVisibleFields((prev) => {
      const newVisible = { ...prev };
      delete newVisible[id];
      return newVisible;
    });
  };

  const toggleFieldVisibility = (id: string) => {
    setVisibleFields((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <Container style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Preview de la tarjeta */}
          <View style={styles.previewSection}>
            <Text style={styles.sectionTitle}>Vista Previa</Text>
            <Card
              title={formData.title || "Título"}
              username={formData.username || "username"}
              description={formData.description || "Descripción"}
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
                    selectedIcon === iconName && styles.iconOptionSelected,
                  ]}
                  onPress={() => setSelectedIcon(iconName)}
                >
                  <Feather
                    name={iconName as any}
                    size={24}
                    color={selectedIcon === iconName ? "#4f7cff" : "#666"}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Formulario */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Información Básica</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Título *</Text>
              <TextInput
                style={styles.input}
                value={formData.title}
                onChangeText={(text) =>
                  setFormData({ ...formData, title: text })
                }
                placeholder="Ej: Gmail, Facebook, GitHub..."
                placeholderTextColor="#666"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Username *</Text>
              <TextInput
                style={styles.input}
                value={formData.username}
                onChangeText={(text) =>
                  setFormData({ ...formData, username: text })
                }
                placeholder="Ej: john.doe@gmail.com"
                placeholderTextColor="#666"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Descripción</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.description}
                onChangeText={(text) =>
                  setFormData({ ...formData, description: text })
                }
                placeholder="Ej: Cuenta de correo personal"
                placeholderTextColor="#666"
                multiline
                numberOfLines={3}
              />
            </View>
          </View>

          {/* Campos Adicionales */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Campos Adicionales</Text>
              <TouchableOpacity
                style={styles.addFieldButton}
                onPress={() => setShowFieldTypeSelector(true)}
              >
                <Feather name="plus" size={20} color="#10b981" />
                <Text style={styles.addFieldText}>Agregar Campo</Text>
              </TouchableOpacity>
            </View>

            {/* Selector de tipo de campo */}
            {showFieldTypeSelector && (
              <View style={styles.fieldTypeSelector}>
                <Text style={styles.fieldTypeSelectorTitle}>
                  Selecciona el tipo de campo:
                </Text>
                {fieldTypes.map((fieldType) => (
                  <TouchableOpacity
                    key={fieldType.key}
                    style={styles.fieldTypeOption}
                    onPress={() => addAdditionalField(fieldType)}
                  >
                    <Feather
                      name={fieldType.icon as any}
                      size={18}
                      color="#4f7cff"
                    />
                    <Text style={styles.fieldTypeOptionText}>
                      {fieldType.label}
                    </Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity
                  style={styles.cancelFieldTypeButton}
                  onPress={() => setShowFieldTypeSelector(false)}
                >
                  <Text style={styles.cancelFieldTypeText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Campos adicionales creados */}
            {additionalFields.map((field) => {
              const fieldTypeInfo = fieldTypes.find(
                (ft) => ft.key === field.type,
              );
              const isSecure = ["pin", "password"].includes(field.type);
              const isNote = field.type === "note";
              const isVisible = visibleFields[field.id];

              return (
                <View key={field.id} style={styles.additionalFieldContainer}>
                  <View style={styles.additionalFieldHeader}>
                    <Text style={styles.inputLabel}>
                      {fieldTypeInfo?.label || field.type}
                    </Text>
                    <TouchableOpacity
                      style={styles.removeFieldButton}
                      onPress={() => removeAdditionalField(field.id)}
                    >
                      <Feather name="x" size={18} color="#ef4444" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.inputContainer}>
                    <TextInput
                      style={[styles.input, isSecure && styles.secureInput]}
                      value={field.value}
                      onChangeText={(text) =>
                        updateAdditionalField(field.id, text)
                      }
                      placeholder={`Ingresa ${fieldTypeInfo?.label.toLowerCase() || field.type}`}
                      placeholderTextColor="#666"
                      secureTextEntry={isSecure && !isVisible}
                      multiline={isNote}
                      numberOfLines={isNote ? 2 : 1}
                    />
                    {isSecure && (
                      <TouchableOpacity
                        style={styles.visibilityButton}
                        onPress={() => toggleFieldVisibility(field.id)}
                      >
                        <Feather
                          name={isVisible ? "eye-off" : "eye"}
                          size={18}
                          color="#666"
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}
          </View>

          {/* Botones */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}
            >
              <Text style={styles.saveButtonText}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Container>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: "#181818",
  },
  container: {
    flex: 1,
    justifyContent: "flex-start", // Sobrescribe el 'center' del Container
    alignItems: "stretch", // Sobrescribe el 'center' del Container
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
  previewSection: {
    marginBottom: 32,
  },
  iconScrollContainer: {
    paddingHorizontal: 8,
    gap: 12,
  },
  iconOption: {
    backgroundColor: "#2a2a2a",
    borderRadius: 12,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
    marginRight: 12,
  },
  iconOptionSelected: {
    borderColor: "#4f7cff",
    backgroundColor: "#2d3748",
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#2a2a2a",
    borderRadius: 10,
    padding: 16,
    color: "#ffffff",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#3a3a3a",
    flex: 1,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  secureInput: {
    paddingRight: 50, // Espacio para el botón de visibilidad
  },
  visibilityButton: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: [{ translateY: -9 }],
    padding: 4,
    zIndex: 1,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  addFieldButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#10b981",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  addFieldText: {
    color: "#10b981",
    fontSize: 14,
    fontWeight: "500",
  },
  fieldTypeSelector: {
    backgroundColor: "#2a2a2a",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#3a3a3a",
  },
  fieldTypeSelectorTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 12,
  },
  fieldTypeOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
    gap: 12,
  },
  fieldTypeOptionText: {
    color: "#ffffff",
    fontSize: 15,
  },
  cancelFieldTypeButton: {
    alignSelf: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  cancelFieldTypeText: {
    color: "#666",
    fontSize: 14,
  },
  additionalFieldContainer: {
    backgroundColor: "#2a2a2a",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#3a3a3a",
  },
  additionalFieldHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  removeFieldButton: {
    padding: 4,
  },
  customLabelInput: {
    marginBottom: 12,
    fontSize: 14,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#666",
  },
  cancelButtonText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {
    backgroundColor: "#10b981",
  },
  saveButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});
