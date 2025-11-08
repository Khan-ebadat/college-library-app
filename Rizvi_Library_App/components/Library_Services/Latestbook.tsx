import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  LayoutAnimation,
  Platform,
  UIManager,
  Linking,
} from 'react-native';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const LatestBooksScreen = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleAccordion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(!isExpanded);
  };

  const handleBookPress = (url :string) => {
    if (url && url !== '#') {
      Linking.openURL(url).catch(err => 
        console.error('Error opening URL:', err)
      );
    }
  };

  // Sample books data - you can replace this with your actual data
  const booksData = [
    'LATEST BOOKS 2025',
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>LATEST BOOKS</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumbContainer}>
        <Text style={styles.breadcrumbText}>Homepage</Text>
        <Text style={styles.breadcrumbSeparator}> {'>'} </Text>
        <Text style={styles.breadcrumbActive}>Latest Books</Text>
      </View>

      {/* Content Section */}
      <View style={styles.contentSection}>
        <Text style={styles.sectionTitle}>Latest Books</Text>

        {/* Centered Container */}
        <View style={styles.centeredContainer}>
          {/* Accordion */}
          <View style={styles.accordionContainer}>
            <TouchableOpacity
              style={styles.accordionHeader}
              onPress={toggleAccordion}
              activeOpacity={0.7}
            >
              <Text style={styles.accordionHeaderText}>Latest Books</Text>
              <Text style={styles.accordionIcon}>{isExpanded ? '−' : '+'}</Text>
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.accordionContent}>
                <View style={styles.contentBox}>
                  {booksData.map((book, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.listItem}
                      onPress={() => handleBookPress('#')} // Replace '#' with actual URL
                      activeOpacity={0.7}
                    >
                      <Text style={styles.bullet}>•</Text>
                      <Text style={styles.listItemText}>{book}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  heroSection: {
    backgroundColor: '#3a3a3a',
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 2,
  },
  breadcrumbContainer: {
    backgroundColor: '#2a2a2a',
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  breadcrumbText: {
    color: '#ffffff',
    fontSize: 14,
  },
  breadcrumbSeparator: {
    color: '#ffffff',
    fontSize: 14,
    marginHorizontal: 5,
  },
  breadcrumbActive: {
    color: '#00bcd4',
    fontSize: 14,
  },
  contentSection: {
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00bcd4',
    marginBottom: 30,
    alignSelf: 'flex-start',
    width: '100%',
  },
  centeredContainer: {
    width: '100%',
    alignItems: 'center',
  },
  accordionContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  accordionHeader: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accordionHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  accordionIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#666666',
  },
  accordionContent: {
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    alignItems: 'center',
  },
  contentBox: {
    width: '100%',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: '100%',
    borderRadius: 4,
  },
  bullet: {
    fontSize: 16,
    color: '#333333',
    marginRight: 12,
  },
  listItemText: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
  },
});

export default LatestBooksScreen;