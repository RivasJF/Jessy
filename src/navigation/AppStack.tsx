import { useAuth } from "@/src/context/AuthContext";
import Button from "@/src/shared/components/Button";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SQLiteProvider } from "expo-sqlite";
import React, { useCallback, useMemo } from "react";
import Create from "../feature/home/screens/createPage";
import Home from "../feature/home/screens/homePage";
import Info from "../feature/home/screens/infoPage";
import { createDbIfNeeded } from "../shared/util/scriptDB";

// Define the stack param list so we can pass typed params between screens
export type RootStackParamList = {
  Home: undefined;
  Create:
    | {
        id?: string;
        title?: string;
        username?: string;
        description?: string;
        iconName?: string;
        additionalFields?: string;
      }
    | undefined;
  Info: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppStack = () => {
  const { logout } = useAuth();

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  const screenOptions = useMemo(
    () => ({
      headerStyle: {
        backgroundColor: "#1a1a1a",
      },
      headerTintColor: "#ffffff",
      headerTitleStyle: {
        fontWeight: "600" as const,
        fontSize: 20,
      },
      headerRight: () => (
        <Button
          title="Exit"
          onPress={handleLogout}
          style={{
            backgroundColor: "#10b981",
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8,
            minWidth: 80,
            shadowColor: "#10b981",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
            elevation: 3,
          }}
        />
      ),
    }),
    [handleLogout],
  );

  return (
    <SQLiteProvider databaseName="cuentas.db" onInit={createDbIfNeeded}>
      <Stack.Navigator screenOptions={screenOptions}>
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: "Home" }}
        />
        <Stack.Screen
          name="Create"
          component={Create}
          options={{
            title: "Nueva Cuenta",
            presentation: "modal",
            headerRight: () => null,
          }}
        />
        <Stack.Screen
          name="Info"
          component={Info}
          options={{
            title: "Detalle",
            presentation: "modal",
            headerRight: () => null,
          }}
        />
      </Stack.Navigator>
    </SQLiteProvider>
  );
};
