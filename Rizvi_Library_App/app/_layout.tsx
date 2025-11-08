import { Stack, useRouter } from "expo-router";
import React, { useState } from 'react';
import Header from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export default function RootLayout() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('HOME');

  const handleNavigation = (routeName: string) => {
    router.push(routeName as any);
  };

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="ourlibrary" options={{ title: 'Our Library' }} />
    </Stack>
  );
}