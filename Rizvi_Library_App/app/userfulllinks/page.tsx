
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/menuSidebar';
import React, { useState } from 'react';
import { useRouter } from "expo-router";
import { View, StyleSheet, ScrollView } from 'react-native';
import ContactPage from '@/components/Abouts_Us/Contact_Us';
import UsefulLinksScreen from '@/components/Resources/E-resource_usefulllink';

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
        <UsefulLinksScreen/>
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