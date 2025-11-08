import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

export const AboutUsPage = () => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>ABOUT US</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          <Text style={styles.breadcrumbGray}>Homepage</Text>
          <Text> / </Text>
          <Text style={styles.breadcrumbCyan}>About Us</Text>
        </Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Library Section */}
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
                OUR <Text style={styles.titleCyan}>LIBRARY</Text>
              </Text>

              <Text style={styles.paragraph}>
                Our library is the heart of our institution. It was established in the year 1985. 
                The library is well ventilated with a big reading room for study activities, and 
                is situated on the 5th floor. It is spread over an area of 1800 sq Ft. We strive 
                to give the right information to the right users at the right time. Our library is 
                a key resource of information for the academic community.
              </Text>

              {/* Vision Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Our Vision</Text>
                <BulletPoint text="To provide value added services" />
                <BulletPoint text="To serve as knowledge hub of the college" />
                <BulletPoint text="To create knowledge enriched citizen for nation building" />
                <BulletPoint text="To be an inclusive and cater to the needs of the specially abled" />
              </View>

              {/* Objective Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Our Objective</Text>
                <BulletPoint text="To promote reading habits" />
                <BulletPoint text="To meet expectations of the 21st century reader" />
                <BulletPoint text="Provide accessibility to information in a well organized & coherent manner" />
                <BulletPoint text="Act as gateway to digital and electronic information" />
              </View>
            </View>

            {/* Image Column - Now properly positioned on right for tablet */}
            <View style={[
              styles.imageColumn,
              isTablet && styles.imageColumnTablet
            ]}>
              <Image
                source={require('../../assets/images/libraryimage.jpg')}
                style={styles.libraryImage}
                resizeMode="cover"
              />
            </View>
          </View>
        </View>

        {/* Library Block Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>The Library block consists of</Text>
          <BulletPoint text="Reference section with book stacks" />
          <BulletPoint text="Periodical section" />
          <BulletPoint text="Reading room" />
          <BulletPoint text="Issue/Return counter for books and periodicals" />
          <BulletPoint text="Computer section for e-resources" />
          <BulletPoint text="Reprography corner" />
          <BulletPoint text="Resource Centre for the Specially Abled" />
        </View>

        {/* Collection Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>The Library collection</Text>
          <BulletPoint text="Total books : 52564" />
          <BulletPoint text="Journals : 10" />
          <BulletPoint text="Magazines : 14" />
          <BulletPoint text="Newspaper : 12" />
          <BulletPoint text="CD/DVD : 105" />
          <BulletPoint text="E-books : 37" />
        </View>
      </View>
    </View>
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
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: '#374151',
    textAlign: 'justify',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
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
    height: 250,
    borderRadius: 8,
  },
});

export default AboutUsPage;