import React from 'react'
import { Stack } from 'expo-router'

export default function RootScreen() {
  return (
    <Stack
      screenOptions={{
          headerShown: true,
          headerTitleStyle: {
              color: "black",
          },
      }}
    >
        <Stack.Screen name="(bai2)" options={{ headerShown: false }} />
    </Stack>
  )
}
