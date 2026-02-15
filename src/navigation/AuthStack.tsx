// src/app/navigation/AuthStack.tsx
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Login, Register } from "../feature/auth";

const Stack = createNativeStackNavigator();

export const AuthStack = ({ route }: any) => {
  const initialRoute = route?.params?.initialRoute || "Register";

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={initialRoute}
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
    </Stack.Navigator>
  );
};
