import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

const UsingTheLibrary = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>USING THE LIBRARY</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          <Text style={styles.breadcrumbGray}>Homepage</Text>
          <Text> / </Text>
          <Text style={styles.breadcrumbCyan}>Using The Library</Text>
        </Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Main Section */}
        <View style={styles.card}>
          <Text style={styles.mainTitle}>
            USING <Text style={styles.titleCyan}>THE LIBRARY</Text>
          </Text>

          <Text style={styles.timings}>Library timings: 7.00 am to 5.00 pm</Text>

          {/* Book Transaction Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Book Transaction</Text>
            <Text style={styles.paragraph}>
              The students have to register their RFID enabled college Identity cards in the 
              Library system. Books can be borrowed using your Library card and college 
              Identity cards.
            </Text>
          </View>

          {/* Borrow Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Borrow</Text>
            <BulletPoint text="One book will be issued on the Library card for seven days." />
            <BulletPoint text="Reference books will be issued on college identity card for reference in library only." />
          </View>

          {/* Return Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Return</Text>
            <Text style={styles.paragraph}>
              The books should be returned as per the date mentioned on the due date slip 
              on the last Page of the book. If the book is not returned on the due date a fine 
              of Rs.1 will be levied.
            </Text>
          </View>
        </View>

        {/* Rules and Regulations Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Rules and Regulations</Text>
          <BulletPoint text="Wearing Identity Card is compulsory" />
          <BulletPoint text="Maintain silence and discipline in the library" />
          <BulletPoint text="Use of mobile phones is strictly prohibited in the library. Mobiles will be confiscated and a fine of Rs.100/- will be charged" />
          <BulletPoint text="Scanning of college identity cards on RFID scanner during entry and exit of library is compulsory" />
          <BulletPoint text="Writing on reading tables is prohibited" />
          <BulletPoint text="Mishandling and misuse of library resources and valuable" />
        </View>
      </View>
    </ScrollView>
  );
};

const BulletPoint = ({ text } :{text :string}) => (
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
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  titleCyan: {
    color: '#06b6d4',
  },
  timings: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 20,
    fontWeight: '500',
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
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: '#374151',
    textAlign: 'justify',
    marginBottom: 8,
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
});

export default UsingTheLibrary;