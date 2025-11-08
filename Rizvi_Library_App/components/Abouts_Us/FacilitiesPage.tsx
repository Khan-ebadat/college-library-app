import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
  ScrollView
} from 'react-native';

export const FacilitiesServicesPage = () => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>FACILITIES & SERVICES</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          <Text style={styles.breadcrumbGray}>Homepage</Text>
          <Text> / </Text>
          <Text style={styles.breadcrumbCyan}>Facilities & Services</Text>
        </Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Main Facilities Section */}
        <View style={styles.card}>
          <View style={[
            styles.librarySection,
            isTablet && styles.librarySectionTablet
          ]}>
            {/* Text Column */}
            <View style={[
              styles.textColumn,
              isTablet && styles.textColumnTablet
            ]}>
              <Text style={styles.mainTitle}>
                FACILITIES & <Text style={styles.titleCyan}>SERVICES</Text>
              </Text>

              <Text style={styles.sectionTitle}>Library Services</Text>
              
              <View style={styles.servicesList}>
                <BulletPoint text="Open access to a wide range of books" />
                <BulletPoint text="Readers can use the journal/magazines & newspapers available in the library" />
                <BulletPoint text="Library is fully automated using SUN-T4 Library package" />
                <BulletPoint text="Data of books issues are now free using barcode technology" />
                <BulletPoint text="Free Internet access for readers" />
                <BulletPoint text="Access to thousands of e-books and e-journal is possible with help of NLIST and DELNET educational databases" />
                <BulletPoint text="Access to e-books, located at American Center Library" />
                <BulletPoint text="Access to National Digital Library database" />
                <BulletPoint text="Old & new syllabus of arts, science & commerce subjects can be accessed" />
                <BulletPoint text="Book bank facility for academically good & low income group students is provided" />
                <BulletPoint text="Past years question papers are available for reading" />
                <BulletPoint text="Library has web-based bibliography have website and access library catalogs via internet" />
                <BulletPoint text="Back volumes of journals are available" />
                <BulletPoint text="Information on different subjects are compiled for students reference" />
                <BulletPoint text="Competitive books for various exams are available for students reference" />
                <BulletPoint text="A good collection of reference books and postal books helps for the students" />
                <BulletPoint text="Separate section for specially abled readers with JAWS and NVDA screen readers for low-vision students to use computers is provided" />
                <BulletPoint text="Clear reader for visually impaired readers helps to scan the document and read it aloud the text" />
                <BulletPoint text="Kindle reader is available which allows access to wide range of e-books as per the reader choice" />
                <BulletPoint text="Library Membership for Ex-Students & Alumni" />
              </View>
            </View>

            {/* Image Column */}
            <View style={[
              styles.imageColumn,
              isTablet && styles.imageColumnTablet
            ]}>
              <Image
                source={require('../../assets/images/libraryimage.jpg')} // Replace with your actual image
                style={styles.libraryImage}
                resizeMode="cover"
              />
            </View>
          </View>
        </View>

        {/* Additional Services Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Digital Services</Text>
          <BulletPoint text="Online book reservation system" />
          <BulletPoint text="Digital repository of question papers" />
          <BulletPoint text="E-resource access 24/7" />
          <BulletPoint text="Online reference query system" />
          <BulletPoint text="Mobile app for library services" />
        </View>

        {/* Special Facilities */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Special Facilities</Text>
          <BulletPoint text="Spacious reading halls with AC" />
          <BulletPoint text="Group study rooms" />
          <BulletPoint text="Wi-Fi enabled campus" />
          <BulletPoint text="Photocopy and printing services" />
          <BulletPoint text="Scanning facilities" />
        </View>
      </View>
    </ScrollView>
  );
};

const BulletPoint = ({ text }: { text: string }) => (
  <View style={styles.bulletContainer}>
    <Text style={styles.bullet}>•</Text>
    <Text style={styles.bulletText}>{text}</Text>
  </View>
);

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
  librarySection: {
    flexDirection: 'column',
  },
  librarySectionTablet: {
    flexDirection: 'row',
    gap: 20,
  },
  textColumn: {
    flex: 1,
  },
  textColumnTablet: {
    flex: 1,
  },
  imageColumn: {
    marginTop: 16,
  },
  imageColumnTablet: {
    marginTop: 0,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  titleCyan: {
    color: '#06b6d4',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
    marginTop: 8,
  },
  servicesList: {
    marginBottom: 10,
  },
  bulletContainer: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingRight: 10,
  },
  bullet: {
    fontSize: 14,
    color: '#06b6d4',
    marginRight: 8,
    fontWeight: 'bold',
  },
  bulletText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    lineHeight: 20,
  },
  libraryImage: {
    width: '100%',
    height: 300,
    borderRadius: 8,
  },
});

export default FacilitiesServicesPage;