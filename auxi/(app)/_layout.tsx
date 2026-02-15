// app/_layout.tsx o app/index.tsx si no usas layout
import { Slot, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React, { useEffect, useState } from 'react';

const PASSWORD_KEY = 'app_password';

export default function RootLayout() {
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkPassword = async () => {
      const stored = await SecureStore.getItemAsync(PASSWORD_KEY);

      if (stored) {
        router.replace('/(auth)/login'); // redirige a Login
      } else {
        router.replace('/(auth)/register'); // redirige a Register
      }

      setChecking(false);
    };

    checkPassword();
  }, []);

  if (checking) return null; // Puedes mostrar un loading spinner si prefieres

  return <Slot />;
}
