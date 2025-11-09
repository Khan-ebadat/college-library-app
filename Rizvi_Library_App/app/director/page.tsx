

import Footer from '@/components/layout/footer';
import Header from '@/components/layout/menuSidebar';
import React, { useState } from 'react';
import { useRouter } from "expo-router";
import { View, StyleSheet, ScrollView } from 'react-native';
import {PresidentMessagePage} from '@/components/Abouts_Us/PresidentPage';
import DirectorMessagePage from '@/components/Abouts_Us/DirectorsPage';

function Index() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('HOME');

  const handleNavigation = (routeName: string) => {
    router.push(routeName as any);
  };

  return (
    <View style={styles.appContainer}>
      <ScrollView 
        style={styles.scrollContent}
        contentContainerStyle={styles.scrollContentContainer}
      >
      <Header activeTab={activeTab} setActiveTab={setActiveTab} onNavigate={handleNavigation}/>
        <DirectorMessagePage/>
        <Footer/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },
  scrollContent: {
    flex: 1,
  },
  scrollContentContainer: {
    flexGrow: 1,
  },
});

export default Index;