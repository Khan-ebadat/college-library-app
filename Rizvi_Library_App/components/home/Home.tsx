import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface ServiceCategory {
  icon: string;
  title: string;
  description: string;
}

const ExploreScreen = () => {
  const scrollX = useRef(new Animated.Value(width)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const announcementText = "* FYBA/BSC/BCOM Book bank selected students list displayed in library. * August Book Review presentation: 7th & 21st * Register your college identity card at library counter for digital log. * Library Membership card available for all classes.";

  const serviceCategories: ServiceCategory[] = [
    {                
      title: 'BOOKS',
      icon: '📖',
      description: 'A rich source of information. Reading books on varied subjects imparts information and gain knowledge about the subject.',
    },
    {
      title: 'E-BOOKS',
      icon: '💡',
      description: 'A convenient and accessible alternative to print books. It is a text presented in a format which allows it to be read on a computer or handheld device.',
    },
    {
      title: 'DVDS',
      icon: '💿',
      description: 'DVD (digital versatile disc) is a digital optical disc storage format. The medium can store any kind of digital data and is widely used for software and other computer files as well as video programs.',
    },
    {
      title: 'MAGAZINES',
      icon: '📖',
      description: 'A printed or digitally published collection of texts (essays, articles, stories, poems), often illustrated, that is produced at regular intervals. A magazine is a general interest periodical.',
    },
    {
      title: 'NEWSPAPERS',
      icon: '📰',
      description: 'Plays an important role in day to day life; promote many interesting facts about the State, country and the world; increase the general knowledge and communication skills of the reader.',
    },
    {
      title: 'JOURNALS',
      icon: '📝',
      description: 'A scholarly publication containing articles written by researchers, professors and other experts. It focuses on a specific discipline or field of study. Intended for an academic or technical audience, not general readers.',
    },
  ];

  // Floating animation for book icon
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [floatAnim]);

  // Pulse animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  // Glow animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [glowAnim]);

  // Announcement scroll animation
  useEffect(() => {
    const startAnimation = () => {
      scrollX.setValue(width);
      
      Animated.timing(scrollX, {
        toValue: -announcementText.length * 10,
        duration: 50000,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          startAnimation();
        }
      });
    };

    startAnimation();
  }, [scrollX, announcementText.length]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <LinearGradient
        colors={['#0a0a1e', '#1a1a3e', '#0f1847', '#0a0a1e']}
        style={styles.gradient}
      >
        <ScrollView 
          style={styles.scrollView} 
          showsVerticalScrollIndicator={false}
        >
          {/* Announcement Bar */}
          <View style={styles.announcementContainer}>
            <View style={styles.announcementWrapper}>
              <Animated.Text
                numberOfLines={1}
                style={[
                  styles.announcementText,
                  {
                    transform: [{ translateX: scrollX }],
                  },
                ]}
              >
                {announcementText}
              </Animated.Text>
            </View>
          </View>

          {/* Hero Section */}
          <View style={styles.heroSection}>
            {/* Floating Book Icon */}
            <Animated.View 
              style={[
                styles.bookIconContainer,
                { transform: [{ translateY: floatAnim }, { scale: pulseAnim }] }
              ]}
            >
              <LinearGradient
                colors={['#3b82f6', '#06b6d4']}
                style={styles.bookIconGradient}
              >
                <Text style={styles.bookIcon}>📚</Text>
              </LinearGradient>
              {/* Orbiting dots */}
              <View style={[styles.orbitDot, styles.orbitDot1]} />
              <View style={[styles.orbitDot, styles.orbitDot2]} />
            </Animated.View>

            {/* Main Title */}
            <Text style={styles.welcomeText}>WELCOME TO</Text>
            
            <LinearGradient
              colors={['#22d3ee', '#3b82f6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.titleGradient}
            >
              <Text style={styles.mainTitle}>DR. RIZVI</Text>
            </LinearGradient>

            <LinearGradient
              colors={['#60a5fa', '#22d3ee']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.subtitleGradient}
            >
              <Text style={styles.subtitle}>DIGITAL LIBRARY</Text>
            </LinearGradient>

            {/* Description Card */}
            <View style={styles.descriptionCard}>
              <LinearGradient
                colors={['rgba(59, 130, 246, 0.1)', 'rgba(6, 182, 212, 0.1)']}
                style={styles.descriptionGradient}
              >
                <Text style={styles.descriptionText}>
                  Our library is the heart of our institution. Established in 1985, it spans 1880 sq.ft on the 5th floor with a spacious reading room.
                </Text>
                <Text style={[styles.descriptionText, { marginTop: 15 }]}>
                  We deliver the right information to the right users at the right time. Your key resource for academic excellence.
                </Text>
              </LinearGradient>
            </View>

            {/* CTA Button */}
            <TouchableOpacity activeOpacity={0.8}>
              <LinearGradient
                colors={['#06b6d4', '#3b82f6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.ctaButton}
              >
                <Text style={styles.ctaIcon}>✨</Text>
                <Text style={styles.ctaText}>Explore Digital Collection</Text>
                <Text style={styles.ctaIcon}>✨</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Service Categories Grid */}
          <View style={styles.servicesContainer}>
            {serviceCategories.map((service, index) => (
              <View key={index} style={styles.serviceCardWrapper}>
                <LinearGradient
                  colors={['rgba(59, 130, 246, 0.15)', 'rgba(6, 182, 212, 0.15)']}
                  style={styles.serviceCard}
                >
                  <Text style={styles.serviceIcon}>{service.icon}</Text>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceDescription}>{service.description}</Text>
                </LinearGradient>
              </View>
            ))}
          </View>

          {/* Stats Section */}
          <View style={styles.statsContainer}>
            <LinearGradient
              colors={['rgba(59, 130, 246, 0.2)', 'rgba(6, 182, 212, 0.2)']}
              style={styles.statCard}
            >
              <Text style={styles.statNumber}>17748</Text>
              <Text style={styles.statLabel}>Digital Books</Text>
            </LinearGradient>

            <LinearGradient
              colors={['rgba(6, 182, 212, 0.2)', 'rgba(59, 130, 246, 0.2)']}
              style={styles.statCard}
            >
              <Text style={styles.statNumber}>17</Text>
              <Text style={styles.statLabel}>E-Books</Text>
            </LinearGradient>

            <LinearGradient
              colors={['rgba(59, 130, 246, 0.2)', 'rgba(6, 182, 212, 0.2)']}
              style={styles.statCard}
            >
              <Text style={styles.statNumber}>14</Text>
              <Text style={styles.statLabel}>Magazines</Text>
            </LinearGradient>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a1e',
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  // Announcement Bar - Updated to match the second code
  announcementContainer: {
    backgroundColor: '#2196f3',
    height: 40,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  announcementWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  announcementText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: 10,
    textAlign: 'left',
    position: 'absolute',
  },
  // Hero Section
  heroSection: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  bookIconContainer: {
    marginBottom: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookIconGradient: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  bookIcon: {
    fontSize: 70,
  },
  orbitDot: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22d3ee',
  },
  orbitDot1: {
    top: -8,
    right: -8,
  },
  orbitDot2: {
    bottom: -8,
    left: -8,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#60a5fa',
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#60a5fa',
    marginBottom: 10,
    letterSpacing: 2,
  },
  titleGradient: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 10,
  },
  mainTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: 3,
  },
  subtitleGradient: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    letterSpacing: 1,
  },
  descriptionCard: {
    width: '100%',
    marginBottom: 30,
  },
  descriptionGradient: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    padding: 25,
  },
  descriptionText: {
    fontSize: 16,
    color: '#bfdbfe',
    lineHeight: 24,
    textAlign: 'center',
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    shadowColor: '#06b6d4',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  ctaIcon: {
    fontSize: 20,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginHorizontal: 10,
  },
  // Services Section
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
  },
  serviceCardWrapper: {
    width: '48%',
    marginBottom: 20,
  },
  serviceCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    padding: 20,
    minHeight: 220,
  },
  serviceIcon: {
    fontSize: 48,
    marginBottom: 15,
    textAlign: 'center',
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
    textAlign: 'center',
  },
  serviceDescription: {
    fontSize: 12,
    color: '#93c5fd',
    textAlign: 'center',
    lineHeight: 18,
  },
  // Stats Section
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    padding: 20,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 36,
    fontWeight: '900',
    color: '#22d3ee',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#93c5fd',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ExploreScreen;