import { Stack, useRouter } from "expo-router";
import React, { useState } from 'react';
import Header from '@/components/layout/menuSidebar';
import Footer from '@/components/layout/footer';
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('HOME');

  const handleNavigation = (routeName: string) => {
    router.push(routeName as any);
  };

  return (
    <SafeAreaProvider> 
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="ourlibrary" options={{ title: 'Our Library' }} />
    </Stack>
    </SafeAreaProvider>
  );
}