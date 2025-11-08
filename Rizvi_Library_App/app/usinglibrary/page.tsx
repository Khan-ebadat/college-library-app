import Footer from '@/components/layout/footer';
import Header from '@/components/layout/menuSidebar';
import React, { useState } from 'react';
import { useRouter } from "expo-router";
import { View, StyleSheet, ScrollView } from 'react-native';
import UsingTheLibrary from '@/components/Abouts_Us/Using_library';

function UsingLibraryPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('ABOUT_US_using-library'); // Match the header ID

  const handleNavigation = (routeName: string) => {
    if (routeName === '/') {
      router.push('/');
    } else {
      router.push(routeName as any);
    }
  };

  return (
    <View style={styles.appContainer}>
      <ScrollView 
        style={styles.scrollContent}
        contentContainerStyle={styles.scrollContentContainer}
      >
      <Header activeTab={activeTab} setActiveTab={setActiveTab} onNavigate={handleNavigation}/>
        <UsingTheLibrary/>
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

export default UsingLibraryPage;