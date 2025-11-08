import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
  ScrollView
} from 'react-native';

export const DirectorMessagePage = () => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>DIRECTOR&apos;S MESSAGE</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          <Text style={styles.breadcrumbGray}>Homepage</Text>
          <Text> / </Text>
          <Text style={styles.breadcrumbCyan}>Director&apos;s Message</Text>
        </Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.card}>
          <View style={[
            styles.directorSection,
            isTablet && styles.directorSectionTablet
          ]}>
            {/* Image Column - Left Side */}
            <View style={[
              styles.imageColumn,
              isTablet && styles.imageColumnTablet
            ]}>
              <Image
                source={require('../../assets/images/director.jpg')} // Replace with actual image
                style={styles.directorImage}
                resizeMode="cover"
              />
              <Text style={styles.directorName}>ADV. RUBINA ASHTA</Text>
              <Text style={styles.directorDesignation}>Director</Text>
            </View>

            {/* Text Column - Right Side */}
            <View style={[
              styles.textColumn,
              isTablet && styles.textColumnTablet
            ]}>
              <Text style={styles.mainTitle}>
                MESSAGE FROM THE <Text style={styles.titleCyan}>DIRECTOR</Text>
              </Text>

              <Text style={styles.paragraph}>
                Adhering actively to our motto, &quot;Graduate, Humane and Spiritual&quot; and following 
                the words of guidance of our chief patron, Dr. A. H. Rizvi, we strive to create 
                citizens who are able to face challenges of the contemporary world.
              </Text>

              <Text style={styles.paragraph}>
                We impart education that is value and skill based to enable students to accomplish 
                their dreams and aspirations. Our reliable accomplishments expand the frontiers of 
                knowledge. In this era of Globalization of education, our focus is on quality of 
                education. As an educational institution we continuously strive for sustainable 
                and enhancement of quality in every aspect.
              </Text>

              <Text style={styles.paragraph}>
                Rizvi College of Arts, Science & Commerce stands committed to the practice of 
                academic freedom and encourages cultural diversity as it continues to attract 
                students from society. We aim at the upliftment of urban and rural youth, driven 
                by relentless quest to excel.
              </Text>

              <Text style={styles.paragraph}>
                The change consistently and passionately in the new era sought a synergistic 
                outcome among a blend of knowledge, skill, creativity and competence created on 
                the bedrock of secularism and ethical values.
              </Text>

              <Text style={styles.paragraph}>
                We encourage independent thinking that helps students in developing holistic 
                perception, strong domain knowledge, contemporary skill sets and positive attitudes. 
                The management provides the best in terms of knowledge, infrastructure & environment.
              </Text>

              <Text style={styles.paragraph}>
                Our students have been achieving tremendous results in academics, sports and 
                co-curricular activities and we aspire to achieve many milestones in the future.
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
  directorSection: {
    flexDirection: 'column',
  },
  directorSectionTablet: {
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
  directorImage: {
    width: 200,
    height: 200,
    borderRadius: 100, // Circular image
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#06b6d4',
  },
  directorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 4,
  },
  directorDesignation: {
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

export default DirectorMessagePage;