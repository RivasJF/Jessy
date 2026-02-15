import { Ionicons } from "@expo/vector-icons";
import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../../../context/AuthContext";

export function Login() {
  const { login, loginBiometric } = useAuth();
  const router = useRouter();
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [biometricAvailable, setBiometricAvailable] = useState<boolean>(false);
  const [biometricType, setBiometricType] = useState<string | null>(null);

  useEffect(() => {
    const checkBiometrics = async () => {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supportedTypes =
        await LocalAuthentication.supportedAuthenticationTypesAsync();

      if (hasHardware && isEnrolled) {
        setBiometricAvailable(true);
        if (
          supportedTypes.includes(
            LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
          )
        ) {
          setBiometricType("Face ID");
        } else if (
          supportedTypes.includes(
            LocalAuthentication.AuthenticationType.FINGERPRINT,
          )
        ) {
          setBiometricType("Huella Digital");
        } else {
          setBiometricType("Biometría");
        }
      }
    };
    checkBiometrics();
  }, []);

  const handleLogin = async () => {
    const success = await login(password);
    if (success) {
      router.replace("/(pocket)");
    } else {
      Alert.alert(
        "Error de Contraseña",
        "La contraseña ingresada es incorrecta.",
      );
    }
  };

  const handleBiometricLogin = async () => {
    const success = await loginBiometric();
    if (success) {
      router.replace("/(pocket)");
    } else {
      Alert.alert(
        "Autenticación Biométrica Fallida",
        "No pudimos verificar tu identidad con los datos biométricos. Intenta nuevamente o usa tu contraseña.",
      );
    }
  };

  const handleChangePassword = async () => {
    // Si la biometría está disponible, intentamos usarla primero
    if (biometricAvailable) {
      const biometricSuccess = await loginBiometric();
      if (biometricSuccess) {
        router.push("/(auth)/register"); // Redirige a la página de registro/cambio de contraseña
        return; // Sal de la función después de la redirección
      } else {
        // Si la biometría falla, informa al usuario y permite que use la contraseña
        Alert.alert(
          "Autenticación Biométrica Fallida",
          "No pudimos verificar tu identidad con biometría. Por favor, ingresa tu contraseña.",
        );
        // Opcional: podrías enfocar el campo de contraseña aquí
        return; // Permite que el usuario intente con la contraseña si la biometría falla
      }
    }

    // Si la biometría no está disponible o falló, procede con la autenticación por contraseña
    if (!password) {
      Alert.alert("Atención", "Ingresa tu contraseña actual para continuar.");
      return;
    }

    const success = await login(password);
    if (success) {
      Alert.alert(
        "Autenticación Exitosa",
        "Contraseña verificada. Ahora puedes cambiar tu contraseña.",
      );
      router.push("/(auth)/register"); // Redirige a la página de registro/cambio de contraseña
    } else {
      Alert.alert("Error de Contraseña", "Contraseña actual incorrecta.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Iniciar Sesión</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Bienvenido</Text>
          <Text style={styles.subtitle}>
            Ingresa tu contraseña o usa biometría para continuar
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#666"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                keyboardType="default"
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="#666"
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
          </TouchableOpacity>

          {biometricAvailable && (
            <TouchableOpacity
              style={styles.biometricButton}
              onPress={handleBiometricLogin}
            >
              <Ionicons
                name={
                  biometricType === "Face ID"
                    ? "finger-print-outline"
                    : "finger-print-outline"
                }
                size={24}
                color="#FFFFFF"
                style={styles.biometricIcon}
              />
              <Text style={styles.biometricButtonText}>
                {biometricType
                  ? `Iniciar con ${biometricType}`
                  : "Iniciar con Biometría"}
              </Text>
            </TouchableOpacity>
          )}

          {/* Botón para cambiar contraseña */}
          <TouchableOpacity
            style={styles.changePasswordButton}
            onPress={handleChangePassword}
          >
            <Text style={styles.changePasswordText}>Cambiar Contraseña</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1A1A",
  },
  header: {
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginTop: 30,
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    lineHeight: 22,
  },
  form: {
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2A2A2A",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#333",
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#FFFFFF",
    paddingVertical: 15,
  },
  eyeIcon: {
    padding: 5,
  },
  loginButton: {
    backgroundColor: "#4ECDC4",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#4ECDC4",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  biometricButton: {
    backgroundColor: "#3A3A3A",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#555",
  },
  biometricButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
  biometricIcon: {
    // Puedes ajustar el tamaño o el margen del icono si es necesario
  },
  changePasswordButton: {
    backgroundColor: "transparent",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#4ECDC4",
  },
  changePasswordText: {
    color: "#4ECDC4",
    fontSize: 16,
    fontWeight: "600",
  },
});
