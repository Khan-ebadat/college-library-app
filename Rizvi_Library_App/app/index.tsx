import Footer from '@/components/layout/footer';
import Header from '@/components/layout/menuSidebar';
import React, { useState } from 'react';
import { useRouter, useLocalSearchParams } from "expo-router";
import { View, StyleSheet, ScrollView } from 'react-native';
import ExploreScreen from '@/components/home/Home';

function Index() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState('HOME');

  const handleNavigation = (routeName: string) => {
    if (routeName === 'Home' || routeName === '/') {
      // If already on home, do nothing or scroll to top
      setActiveTab('HOME');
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
        <ExploreScreen/>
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



// import Footer from '@/components/layout/footer';
// import Header from '@/components/layout/navbar';
// import React, { useState } from 'react';
// import { useRouter } from "expo-router";
// import { View, StyleSheet, ScrollView } from 'react-native';
// import StaffPage from '@/components/Abouts_Us/Staff';
// import NoticesPage from '@/components/Abouts_Us/Notices';

// function Index() {
//   const router = useRouter();
//   const [activeTab, setActiveTab] = useState('HOME');

//   const handleNavigation = (routeName: string) => {
//     router.push(routeName as any);
//   };

//   return (
//     <View style={styles.appContainer}>
//       <Header activeTab={activeTab} setActiveTab={setActiveTab} onNavigate={handleNavigation}/>
//       <ScrollView 
//         style={styles.scrollContent}
//         contentContainerStyle={styles.scrollContentContainer}
//       >
//         <NoticesPage/>
//         <Footer/>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   appContainer: {
//     flex: 1,
//   },
//   scrollContent: {
//     flex: 1,
//   },
//   scrollContentContainer: {
//     flexGrow: 1,
//   },
// });

// export default Index;



// import Footer from '@/components/layout/footer';
// import Header from '@/components/layout/navbar';
// import React, { useState } from 'react';
// import { useRouter } from "expo-router";
// import { View, StyleSheet, ScrollView } from 'react-native';
// import Photos from '@/components/Gallery/Photo';

// function Index() {
//   const router = useRouter();
//   const [activeTab, setActiveTab] = useState('HOME');

//   const handleNavigation = (routeName: string) => {
//     router.push(routeName as any);
//   };

//   return (
//     <View style={styles.appContainer}>
//       <Header activeTab={activeTab} setActiveTab={setActiveTab} onNavigate={handleNavigation}/>
//       <ScrollView 
//         style={styles.scrollContent}
//         contentContainerStyle={styles.scrollContentContainer}
//       >
//         <Photos/>
//         <Footer/>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   appContainer: {
//     flex: 1,
//   },
//   scrollContent: {
//     flex: 1,
//   },
//   scrollContentContainer: {
//     flexGrow: 1,
//   },
// });

// export default Index;