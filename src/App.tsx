// src/app/App.tsx
import React from "react";
import { RootNavigator } from "./navigation/RootNavigatior";
import { AppProviders } from "./Provider";

export default function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
