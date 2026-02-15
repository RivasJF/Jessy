import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import Index from "../feature/home/screens";

const Stack = createNativeStackNavigator();

export const AppStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={Index} />
    </Stack.Navigator>
  );
};
