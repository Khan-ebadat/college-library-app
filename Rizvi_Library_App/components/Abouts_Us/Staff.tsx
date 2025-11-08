import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  useWindowDimensions,
  ScrollView
} from 'react-native';

export const StaffPage = () => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>STAFF</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          <Text style={styles.breadcrumbGray}>Homepage</Text>
          <Text> / </Text>
          <Text style={styles.breadcrumbCyan}>Staff</Text>
        </Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Main Staff Section with Image */}
        <View style={styles.card}>
          <View style={[
            styles.staffSection,
            isTablet && styles.staffSectionTablet
          ]}>
            {/* Text Column */}
            <View style={[
              styles.textColumn,
              isTablet && styles.textColumnTablet
            ]}>
              <Text style={styles.mainTitle}>
                STAFF
              </Text>

              {/* Librarian Section */}
              <View style={styles.roleSection}>
                <Text style={styles.sectionTitle}>Librarian</Text>
                <StaffMember name="Metabana Ethernet" />
                <StaffMember name="MxMobile Zeller" />
              </View>

              {/* Asst. Librarian Section */}
              <View style={styles.roleSection}>
                <Text style={styles.sectionTitle}>Asst. Librarian</Text>
                <StaffMember name="Metabanas Oswalick" />
              </View>

              {/* Library Attendants Section */}
              <View style={styles.roleSection}>
                <Text style={styles.sectionTitle}>Library Attendants</Text>
                <StaffMember name="Metabayavid Singh" />
                <StaffMember name="Metabanual Gowde" />
                <StaffMember name="Mxmyllah Abbasi" />
                <StaffMember name="Metabans Abbasi" />
                <StaffMember name="MxMobile/Nadam" />
                <StaffMember name="MxAndroid/Installer" />
                <StaffMember name="MxMobile/marketaller" />
                <StaffMember name="MxGavelli /3a" />
                <StaffMember name="Mx-Masani Studio" />
              </View>

              {/* Library Clerk Section */}
              <View style={styles.roleSection}>
                <Text style={styles.sectionTitle}>Library Clerk</Text>
                <StaffMember name="Met Bitterl Ettival" />
              </View>
            </View>

            {/* Image Column */}
            <View style={[
              styles.imageColumn,
              isTablet && styles.imageColumnTablet
            ]}>
              <Image
                source={require('../../assets/images/libraryimage.jpg')} // Replace with your staff image
                style={styles.staffImage}
                resizeMode="cover"
              />
              <Text style={styles.imageCaption}>Our Dedicated Library Team</Text>
            </View>
          </View>
        </View>

        {/* Additional Info Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Library Staff Responsibilities</Text>
          <BulletPoint text="Manage library operations and services" />
          <BulletPoint text="Assist students and faculty with research" />
          <BulletPoint text="Maintain library collections and databases" />
          <BulletPoint text="Organize and catalog new acquisitions" />
          <BulletPoint text="Provide technical support for digital resources" />
          <BulletPoint text="Ensure smooth day-to-day library functions" />
          <BulletPoint text="Support students with special needs" />
        </View>

        {/* Contact Information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Staff Availability</Text>
          <BulletPoint text="Monday to Friday: 8:00 AM - 6:00 PM" />
          <BulletPoint text="Saturday: 9:00 AM - 4:00 PM" />
          <BulletPoint text="Sunday: Closed" />
          <BulletPoint text="Email: library@college.edu" />
          <BulletPoint text="Phone: +91-XXXXX-XXXXX" />
        </View>
      </View>
    </ScrollView>
  );
};

const StaffMember = ({ name }: { name: string }) => (
  <View style={styles.staffContainer}>
    <Text style={styles.bullet}>•</Text>
    <Text style={styles.staffName}>{name}</Text>
  </View>
);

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
  staffSection: {
    flexDirection: 'column',
  },
  staffSectionTablet: {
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
    alignItems: 'center',
  },
  imageColumnTablet: {
    marginTop: 0,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  staffImage: {
    width: '100%',
    height: 250,
    borderRadius: 8,
    marginBottom: 10,
  },
  imageCaption: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  roleSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#06b6d4',
    paddingLeft: 12,
  },
  staffContainer: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingRight: 10,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 14,
    color: '#06b6d4',
    marginRight: 8,
    fontWeight: 'bold',
    marginTop: 2,
  },
  staffName: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    lineHeight: 20,
  },
  bulletContainer: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingRight: 10,
  },
  bulletText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    lineHeight: 20,
  },
});

export default StaffPage;