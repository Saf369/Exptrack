import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { AuthProvider } from '@/contexts/AuthContext'

const StackLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)" />

      <Stack.Screen name="(modals)/profileModal" options={{
        presentation: "modal"
      }} />

      <Stack.Screen name="(modals)/walletModal" options={{
        presentation: "modal"
      }} />

      <Stack.Screen name="(modals)/transactionModal" options={{
        presentation: "modal"
      }} />

      <Stack.Screen name="(modals)/searchModal" options={{
        presentation: "modal"
      }} />

    </Stack>
  )
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StackLayout />
    </AuthProvider>
  )
}

const styles = StyleSheet.create({})