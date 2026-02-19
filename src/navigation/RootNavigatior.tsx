// src/app/navigation/RootNavigator.tsx
import { useAuth } from "@/src/context/AuthContext";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { AppStack } from "./AppStack";
import { AuthStack } from "./AuthStack";

export type RootStackParamList = {
  App: undefined;
  Auth: { initialRoute: "Login" | "Register" };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const { isAuthenticated, hasPassword, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen name="App" component={AppStack} />
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthStack}
          initialParams={{ initialRoute: hasPassword ? "Login" : "Register" }}
        />
      )}
    </Stack.Navigator>
  );
};
