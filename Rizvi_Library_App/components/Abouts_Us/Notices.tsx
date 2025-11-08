import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  // useWindowDimensions,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';

type NoticeItem = {
  date: string;
  pdf: string;
};

export const NoticesPage = () => {
  // const { width } = useWindowDimensions();
  // const isTablet = width > 768;

  // Function to handle PDF opening
  const handleOpenPDF = (pdfUrl: string, noticeTitle: string) => {
    if (pdfUrl) {
      Linking.openURL(pdfUrl).catch(() => {
        Alert.alert('Error', `Could not open PDF for ${noticeTitle}`);
      });
    } else {
      Alert.alert('Info', `PDF link for ${noticeTitle} will be available soon`);
    }
  };

  // Notice data (you can replace with your real URLs)
  const notices :NoticeItem[] = [
    { date: '13-10-2025', pdf: '' },
    { date: '11-09-2025', pdf: '' },
    { date: '09-09-2025', pdf: '' },
    { date: '22-08-2025', pdf: '' },
    { date: '18-08-2025', pdf: '' },
    { date: '15-08-2025', pdf: '' },
    { date: '13-08-2025', pdf: '' },
    { date: '05-08-2025', pdf: '' },
    { date: '31-07-2025', pdf: '' },
    { date: '24-07-2025', pdf: '' },
    { date: '21-07-2025', pdf: '' },
    { date: '18-07-2025', pdf: '' },
    { date: '15-07-2025', pdf: '' },
    { date: '12-07-2025', pdf: '' },
    { date: '08-07-2025', pdf: '' },
    { date: '04-07-2025', pdf: '' },
    { date: '01-07-2025', pdf: '' },
    { date: '28-06-2025', pdf: '' },
    { date: '24-06-2025', pdf: '' },
    { date: '18-06-2025', pdf: '' },
    { date: '13-06-2025', pdf: '' },
    { date: '09-06-2025', pdf: '' },
    { date: '04-06-2025', pdf: '' },
    { date: '31-05-2025', pdf: '' },
    { date: '24-05-2025', pdf: '' },
    { date: '18-05-2025', pdf: '' },
    { date: '13-05-2025', pdf: '' },
    { date: '10-05-2025', pdf: '' },
    { date: '08-05-2025', pdf: '' },
    { date: '04-05-2025', pdf: '' },
    { date: '28-04-2025', pdf: '' },
    { date: '24-04-2025', pdf: '' },
    { date: '20-04-2025', pdf: '' },
    { date: '18-04-2025', pdf: '' },
    { date: '12-04-2025', pdf: '' },
    { date: '08-04-2025', pdf: '' },
    { date: '04-04-2025', pdf: '' },
    { date: '31-03-2025', pdf: '' },
    { date: '26-03-2025', pdf: '' },
    { date: '20-03-2025', pdf: '' },
    { date: '15-03-2025', pdf: '' },
    { date: '12-03-2025', pdf: '' },
    { date: '08-03-2025', pdf: '' },
    { date: '05-03-2025', pdf: '' },
    { date: '28-02-2025', pdf: '' },
    { date: '24-02-2025', pdf: '' },
    { date: '19-02-2025', pdf: '' },
    { date: '15-02-2025', pdf: '' },
    { date: '10-02-2025', pdf: '' },
    { date: '06-02-2025', pdf: '' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>NOTICES</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>
          <Text style={styles.breadcrumbGray}>Homepage</Text>
          <Text> &gt; </Text>
          <Text style={styles.breadcrumbCyan}>Notices</Text>
        </Text>
      </View>

      {/* Notice list */}
      <View style={styles.content}>
        {notices.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.noticeItem}
            onPress={() =>
              handleOpenPDF(
                item.pdf,
                `Click to view the Notice dated ${item.date}`
              )
            }>
            <Text style={styles.noticeText}>
              Click to view the Notice dated <Text style={styles.noticeDate}>{item.date}</Text>
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

// ---------- Styles ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#1f2937',
    paddingVertical: 25,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  breadcrumb: {
    backgroundColor: '#2e2e2e',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  breadcrumbText: {
    fontSize: 13,
    color: '#d1d5db',
  },
  breadcrumbGray: {
    color: '#9ca3af',
  },
  breadcrumbCyan: {
    color: '#06b6d4',
  },
  content: {
    padding: 20,
  },
  noticeItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  noticeText: {
    fontSize: 14,
    color: '#1f2937',
  },
  noticeDate: {
    fontWeight: '600',
    color: '#007bff',
  },
});

export default NoticesPage;
