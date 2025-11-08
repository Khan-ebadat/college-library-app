import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface LibraryStat {
  count: string;
  label: string;
  icon: string;
}

interface ServiceCategory {
  title: string;
  icon: string;
  description: string;
}


const ExploreScreen = () => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const scrollX = useRef(new Animated.Value(windowWidth)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  // Responsive calculations
  const isSmallDevice = windowWidth < 375 && windowHeight < 667;
  const isLargeDevice = windowWidth > 414 && windowHeight > 736;
  const isTablet = windowWidth > 768 && windowHeight > 1024;

  // Responsive font sizes
  const responsiveFontSize = (baseSize :number) => {
    if (isSmallDevice) return baseSize - 2;
    if (isLargeDevice) return baseSize + 1;
    if (isTablet) return baseSize + 2;
    return baseSize;
  };

  // Responsive spacing
  const responsiveSpacing = (baseSpacing :number) => {
    if (isSmallDevice) return baseSpacing * 0.8;
    if (isLargeDevice) return baseSpacing * 1.1;
    if (isTablet) return baseSpacing * 1.3;
    return baseSpacing;
  };

  // Announcement text
  const announcementText = "*FYBA/BSC/BCOM Book bank selected students list displayed in library. * August Book Review presentation: 7th & 21st *Register your college identity card at library counter for digital log. * Library Membership card available for all classes.";

  const libraryStats :LibraryStat[] = [
    { count: '17748', label: 'BOOKS', icon: '📚' },
    { count: '14', label: 'MAGAZINE', icon: '📄' },
    { count: '17', label: 'E-BOOKS', icon: '📱' },
  ];

  const serviceCategories :ServiceCategory[] = [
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

  // Calculate responsive columns for services
  const getServiceColumns = () => {
    if (isTablet) return 3;
    if (isSmallDevice) return 1;
    return 2;
  };

  const serviceColumns = getServiceColumns();
  const serviceCardWidth = (windowWidth - responsiveSpacing(60)) / serviceColumns;

  // Animation effect for scrolling text
  useEffect(() => {
    const startAnimation = () => {
      // Reset position to start from right
      scrollX.setValue(windowWidth);
      
      animationRef.current = Animated.timing(scrollX, {
        toValue: -announcementText.length * 8,
        duration: 50000,
        useNativeDriver: true,
      });

      animationRef.current.start(({ finished }) => {
        if (finished) {
          startAnimation();
        }
      });
    };

    startAnimation();

    return () => {
      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, [scrollX, announcementText.length, windowWidth]);

  const renderAnnouncementBar = () => (
    <View style={[
      styles.announcementContainer,
      { height: responsiveSpacing(40) }
    ]}>
      <View style={styles.announcementWrapper}>
        <Animated.Text
          numberOfLines={1}
          style={[
            styles.announcementText,
            {
              transform: [{ translateX: scrollX }],
              fontSize: responsiveFontSize(14),
            },
          ]}
        >
          {announcementText}
        </Animated.Text>
      </View>
    </View>
  );

  const renderHeroSection = () => (
    <View style={[
      styles.heroSection,
      { height: isSmallDevice ? 200 : 250 }
    ]}>
      <Image
        source={require('../../assets/images/libraryimage.jpg')}
        style={styles.heroImage}
        resizeMode="cover"
        onError={(error) => console.log('Hero image load error:', error.nativeEvent.error)}
      />
      <View style={styles.heroOverlay}>
        <TouchableOpacity style={[
          styles.specialFeaturesButton,
          {
            paddingHorizontal: responsiveSpacing(15),
            paddingVertical: responsiveSpacing(10),
          }
        ]} activeOpacity={0.8}>
          <Text style={[
            styles.specialFeaturesText,
            { fontSize: responsiveFontSize(12) }
          ]}>
            Special features of library
          </Text>
          <Text style={[
            styles.knowYourLibrary,
            { fontSize: responsiveFontSize(10) }
          ]}>
            KNOW YOUR LIBRARY
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStats = () => (
    <View style={[
      styles.statsContainer,
      {
        paddingVertical: responsiveSpacing(30),
        paddingHorizontal: responsiveSpacing(20),
      }
    ]}>
      {libraryStats.map((stat, index) => (
        <View key={index} style={styles.statCard}>
          <Text style={[
            styles.statIcon,
            { fontSize: responsiveFontSize(30) }
          ]}>
            {stat.icon}
          </Text>
          <Text style={[
            styles.statCount,
            { fontSize: responsiveFontSize(24) }
          ]}>
            {stat.count}
          </Text>
          <Text style={[
            styles.statLabel,
            { fontSize: responsiveFontSize(12) }
          ]}>
            {stat.label}
          </Text>
        </View>
      ))}
    </View>
  );

  const renderWelcomeSection = () => (
    <View style={[
      styles.welcomeSection,
      {
        paddingHorizontal: responsiveSpacing(20),
        paddingVertical: responsiveSpacing(30),
      }
    ]}>
      <View style={styles.welcomeContent}>
        <Text style={[
          styles.welcomeTitle,
          {
            fontSize: responsiveFontSize(22),
            lineHeight: responsiveFontSize(28),
            marginBottom: responsiveSpacing(20),
          }
        ]}>
          WELCOME TO{'\n'}
          <Text style={[
            styles.highlightText,
            { fontSize: responsiveFontSize(24) }
          ]}>
            DR. RIZVI DIGITAL LIBRARY
          </Text>
        </Text>
        <Text style={[
          styles.welcomeDescription,
          {
            fontSize: responsiveFontSize(15),
            lineHeight: responsiveFontSize(24),
            marginBottom: responsiveSpacing(25),
          }
        ]}>
          Our library is the heart of our institution. It was established in the year 1985. The library is 
          well ventilated with a big reading room for study activities, and is situated on the 5th floor.{'\n\n'}
          It is spread over an area of 1880 sq.ft. We strive to give the right information to the right 
          users at the right time. Our library is key resource of information for the academic community.
        </Text>
      </View>
      
      <View style={[
        styles.libraryImageContainer,
        { height: isSmallDevice ? 150 : 200 }
      ]}>
        <Image
          source={require('../../assets/images/libraryimage.jpg')}
          style={styles.libraryDisplayImage}
          resizeMode="cover"
          onError={(error) => console.log('Library display image load error:', error.nativeEvent.error)}
        />
        <View style={[
          styles.imageOverlay,
          {
            paddingVertical: responsiveSpacing(15),
            paddingHorizontal: responsiveSpacing(20),
          }
        ]}>
          <Text style={[
            styles.imageOverlayText,
            { fontSize: responsiveFontSize(18) }
          ]}>
            Digital Library
          </Text>
        </View>
      </View>
      
      {/* Announcement bar */}
      {renderAnnouncementBar()}
    </View>
  );

  const renderServices = () => (
    <View style={[
      styles.servicesContainer,
      { paddingVertical: responsiveSpacing(30) }
    ]}>
      <Text style={[
        styles.servicesTitle,
        {
          fontSize: responsiveFontSize(24),
          marginBottom: responsiveSpacing(30),
        }
      ]}>
        Our Services
      </Text>
      <View style={[
        styles.servicesGrid,
        {
          paddingHorizontal: responsiveSpacing(20),
        }
      ]}>
        {serviceCategories.map((service, index) => (
          <TouchableOpacity 
            key={index} 
            style={[
              styles.serviceCard,
              { 
                width: serviceCardWidth,
                padding: responsiveSpacing(20),
                marginBottom: responsiveSpacing(20),
              }
            ]}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.serviceIcon,
              { fontSize: responsiveFontSize(40) }
            ]}>
              {service.icon}
            </Text>
            <Text style={[
              styles.serviceTitle,
              {
                fontSize: responsiveFontSize(16),
                marginBottom: responsiveSpacing(10),
              }
            ]}>
              {service.title}
            </Text>
            <Text style={[
              styles.serviceDescription,
              {
                fontSize: responsiveFontSize(12),
                lineHeight: responsiveFontSize(16),
              }
            ]}>
              {service.description}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderHeroSection()}
        {renderStats()}
        {renderWelcomeSection()}
        {renderServices()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  // Announcement bar styles
  announcementContainer: {
    backgroundColor: '#2196f3',
    overflow: 'hidden',
    justifyContent: 'center',
    marginTop: 20,
  },
  announcementWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  announcementText: {
    color: '#ffffff',
    fontWeight: '500',
    paddingVertical: 10,
    textAlign: 'left',
    position: 'absolute',
  },
  heroSection: {
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  specialFeaturesButton: {
    backgroundColor: '#f44336',
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  specialFeaturesText: {
    color: '#fff',
    textAlign: 'center',
  },
  knowYourLibrary: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    justifyContent: 'space-around',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    marginBottom: 10,
  },
  statCount: {
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  welcomeSection: {
    flexDirection: 'column',
    backgroundColor: '#fff',
  },
  welcomeContent: {
    width: '100%',
  },
  welcomeTitle: {
    fontWeight: 'bold',
    color: '#333',
  },
  highlightText: {
    color: '#00bcd4',
  },
  welcomeDescription: {
    color: '#666',
    textAlign: 'justify',
  },
  libraryImageContainer: {
    width: '100%',
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  libraryDisplayImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 188, 212, 0.8)',
  },
  imageOverlayText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  servicesContainer: {
    backgroundColor: '#f8f9fa',
  },
  servicesTitle: {
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  serviceIcon: {
    marginBottom: 15,
  },
  serviceTitle: {
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  serviceDescription: {
    color: '#666',
    textAlign: 'center',
  },
});

export default ExploreScreen;