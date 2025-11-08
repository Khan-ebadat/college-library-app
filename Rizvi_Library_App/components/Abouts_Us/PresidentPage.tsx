import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
  ScrollView
} from 'react-native';

export const PresidentMessagePage = () => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>PRESIDENT&apos;S MESSAGE</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          <Text style={styles.breadcrumbGray}>Homepage</Text>
          <Text> / </Text>
          <Text style={styles.breadcrumbCyan}>President&apos;s Message</Text>
        </Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.card}>
          <View style={[
            styles.presidentSection,
            isTablet && styles.presidentSectionTablet
          ]}>
            {/* Image Column - Left Side */}
            <View style={[
              styles.imageColumn,
              isTablet && styles.imageColumnTablet
            ]}>
              <Image
                source={require('../../assets/images/president.jpg')} // Replace with actual image
                style={styles.presidentImage}
                resizeMode="cover"
              />
              <Text style={styles.presidentName}>DR. A. H. RIZVI</Text>
              <Text style={styles.presidentDesignation}>President</Text>
            </View>

            {/* Text Column - Right Side */}
            <View style={[
              styles.textColumn,
              isTablet && styles.textColumnTablet
            ]}>
              <Text style={styles.mainTitle}>
                MESSAGE FROM THE <Text style={styles.titleCyan}>PRESIDENT</Text>
              </Text>

              <Text style={styles.paragraph}>
                I welcome and appreciate the efforts of the Principal, Staff and Students of 
                Ritz College of Arts, Science & Commerce in providing an environment to achieve 
                national and international recognition. Our college is student-focused and 
                learner-centered institution in the Queen of suburbs, Bandra (West, Mumbai).
              </Text>

              <Text style={styles.paragraph}>
                Our mission is to educate students who exhibit a high level of competence in their 
                area of study, sports, cultural and demonstration service to the community. The 
                College values teacher learning, critical thinking, oral and written communication 
                skills, and an understanding of a globally-oriented world.
              </Text>

              <Text style={styles.paragraph}>
                Through intellectual, social, physical, and spiritual development, Ritz College 
                seeks to provide students with skills and strengths they will need in their roles 
                as citizens, professionals, parents, community leaders, employers, employees, 
                teachers, and caring individuals.
              </Text>

              <Text style={styles.paragraph}>
                Our education society is committed to providing you with an outstanding education 
                that is current, relevant, and meaningful in today&apos;s dynamic and rapidly changing 
                global marketplace.
              </Text>

              <Text style={styles.paragraph}>
                I wish you success as you work towards your future.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#1f2937',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 2,
  },
  breadcrumb: {
    backgroundColor: '#374151',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  breadcrumbText: {
    fontSize: 12,
    color: '#d1d5db',
  },
  breadcrumbGray: {
    color: '#9ca3af',
  },
  breadcrumbCyan: {
    color: '#06b6d4',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  presidentSection: {
    flexDirection: 'column',
  },
  presidentSectionTablet: {
    flexDirection: 'row',
    gap: 30,
    alignItems: 'flex-start',
  },
  imageColumn: {
    alignItems: 'center',
    marginBottom: 20,
  },
  imageColumnTablet: {
    flex: 0.4,
    marginBottom: 0,
    alignItems: 'center',
  },
  textColumn: {
    flex: 1,
  },
  textColumnTablet: {
    flex: 0.6,
  },
  presidentImage: {
    width: 200,
    height: 200,
    borderRadius: 100, // This makes it circular
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#06b6d4',
  },
  presidentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 4,
  },
  presidentDesignation: {
    fontSize: 16,
    color: '#06b6d4',
    textAlign: 'center',
    fontWeight: '600',
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  titleCyan: {
    color: '#06b6d4',
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: '#374151',
    textAlign: 'justify',
    marginBottom: 16,
  },
});

export default PresidentMessagePage;