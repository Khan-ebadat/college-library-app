
import AboutUsPage from '@/components/Abouts_Us/OurLibrary';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/menuSidebar';
import React, { useState } from 'react';
import { useRouter } from "expo-router";
import { View, StyleSheet, ScrollView } from 'react-native';
import NewspaperArticles from '@/components/Library_Services/NewsPaper_activity';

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
        <NewspaperArticles/>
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