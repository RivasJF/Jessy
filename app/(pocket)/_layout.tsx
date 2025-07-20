import Button from '@/components/Button'
import { useAuth } from '@/context/AuthContext'
import { Stack, useRouter } from 'expo-router'
import React from 'react'

export default function PocketLayout() {
  const { logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.replace('/(auth)/login')
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#222222' },
        headerTintColor: '#fff',
        headerRight: () => <Button title="Logout" onPress={handleLogout} style={{backgroundColor: '#2bb77aff' }} />,
      }}>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="create" options={{ title: 'Create', presentation: 'modal' }} />
      <Stack.Screen name="[id]" options={{headerShown: false}}/>
    </Stack>
  )
}
