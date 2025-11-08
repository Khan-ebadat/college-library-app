
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from 'react-native';

interface Category {
  title: string;
  hasNew: boolean;
}

const CareersEmploymentNews = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleDropdown = () => {
    setIsExpanded(prev => !prev);
  };

  const handleCategoryPress = (url :string) => {
    if (url && url !== '#') {
      Linking.openURL(url).catch(err => 
        console.error('Error opening URL:', err)
      );
    }
  };

  // Categories Data - organized as shown in the image
  const categoriesData :Category[] = [
    { title: 'ACTUARIAL SCIENCE', hasNew: false },
    { title: 'AIR SPORTS', hasNew: false },
    { title: 'ADVERTISING', hasNew: false },
    { title: 'AGRICULTURAL ENGINEERING EDUCATION', hasNew: false },
    { title: 'ARTIFICIAL INTELLIGENCE', hasNew: true },
    { title: 'BIOTECHNOLOGY', hasNew: false },
    { title: 'BIOMEDICAL', hasNew: false },
    { title: 'BIOTECHNOLOGY', hasNew: false },
    { title: 'CERAMICS & GLASS TECHNOLOGY', hasNew: true },
    { title: 'CHEMISTRY', hasNew: false },
    { title: 'CLERICAL JOB - BANK', hasNew: false },
    { title: 'CLERKS APPO BANKS', hasNew: false },
    { title: 'CRIME SECTION', hasNew: true },
    { title: 'CYBER SECURITY', hasNew: false },
    { title: 'DAIRY INDUSTRY', hasNew: false },
    { title: 'DRONE CAREER', hasNew: true },
    { title: 'ECONOMICS', hasNew: false },
    { title: 'FISHERIES', hasNew: true },
    { title: 'FISHERIES SCIENCE', hasNew: false },
    { title: 'GAMING INDUSTRY', hasNew: true },
    { title: 'GEOGRAPHIC INFORMATION SYSTEMS', hasNew: false },
    { title: 'HIGHER EDUCATION & CAREER', hasNew: false },
    { title: 'HUMAN MANAGEMENT', hasNew: false },
    { title: 'LAW', hasNew: false },
    { title: 'MANUFACTURING SECTOR', hasNew: true },
    { title: 'MARITIME INDUSTRY', hasNew: true },
    { title: 'MARKETING', hasNew: false },
    { title: 'METAVERSE', hasNew: true },
    { title: 'NURSING', hasNew: false },
    { title: 'NUTRITION', hasNew: false },
    { title: 'MATHEMATICS', hasNew: false },
    { title: 'MATERIAL METALLURGY', hasNew: true },
    { title: 'MULTIMEDIA CAREERS', hasNew: true },
    { title: 'PUBLIC INSTITUTION INTERNSHIP', hasNew: false },
    { title: 'PHARMA INDUSTRY', hasNew: true },
    { title: 'PHARMACOVIGILANCE', hasNew: true },
    { title: 'PROFESSOR OF PRACTICE SCHEME', hasNew: true },
    { title: 'ONLINE TEACHING', hasNew: false },
    { title: 'POLYMER TECHNOLOGY', hasNew: true },
    { title: 'RADIOLOGY', hasNew: false },
    { title: 'RESERVE BANK OF INDIA', hasNew: false },
    { title: 'SOCIAL MEDIA MANAGEMENT', hasNew: false },
    { title: 'SOCIAL WORK', hasNew: false },
    { title: 'SCHOOL TEACHER', hasNew: false },
    { title: 'SOUND ENGINEERING AND MUSIC', hasNew: false },
    { title: 'SPECIALIST OFFICER - BANK', hasNew: false },
    { title: 'SUPPLY CHAIN MANAGEMENT', hasNew: false },
    { title: 'SPACE SCIENCE', hasNew: false },
    { title: 'SPORTS COMMENTATOR', hasNew: false },
    { title: 'STAFF SELECTION COMMISSION', hasNew: true },
    { title: 'SUPPLY CHAIN CAREERS', hasNew: true },
    { title: 'TEXTILE SECTOR', hasNew: false },
    { title: 'VIRTUAL EVENT COORDINATION', hasNew: true },
    { title: 'COMPETITIVE EXAMS- (MATERIALS)', hasNew: false },
    { title: 'COMPETITIVE EXAMS- CIVIL SERVICES PRELIMS EXAM', hasNew: false },
    { title: 'COMPETITIVE EXAMS-CIVIL SERVICES INTERVIEW', hasNew: false },
    { title: 'GATE EXAMINATION', hasNew: false },
    { title: 'SWAYAM- ONLINE EDUCATION', hasNew: false },
    { title: 'UG UNIVERSITIES COURSES', hasNew: false },
    { title: 'MEMORY TECHNIQUES FOR COMPETITIVE EXAMS', hasNew: false },
    { title: 'CAREERS IN ECONOMICS', hasNew: false },
    { title: 'SIAC & PIAS', hasNew: false },
    { title: 'UPSC PREPARATION PRESENTATION', hasNew: false },
  ];

  const renderCategoryItem = (category :any, index :number) => (
    <TouchableOpacity
      key={index}
      style={styles.categoryItem}
      onPress={() => handleCategoryPress('#')}
    >
      <View style={styles.categoryContent}>
        <Text style={styles.bullet}>•</Text>
        <View style={styles.categoryTextContainer}>
          <View style={styles.categoryTitleRow}>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            {category.hasNew && (
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CAREERS: EMPLOYMENT NEWS</Text>
      </View>
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.breadcrumb}>
          <Text style={styles.breadcrumbText}>Homepage</Text>
          <Text style={styles.breadcrumbSeparator}> / </Text>
          <Text style={styles.breadcrumbActive}>CAREERS: EMPLOYMENT NEWS</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.pageTitle}>
            <Text style={styles.pageTitleText}>CAREERS: EMPLOYMENT NEWS</Text>
          </View>

          <View style={styles.categoriesSection}>
            <View style={styles.categoryCard}>
              <TouchableOpacity
                style={styles.cardHeader}
                onPress={toggleDropdown}
              >
                <Text style={styles.cardTitle}>CAREERS: EMPLOYMENT NEWS</Text>
              </TouchableOpacity>
              {isExpanded && (
                <View style={styles.categoriesContainer}>
                  {categoriesData.map((category, index) => 
                    renderCategoryItem(category, index)
                  )}
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 20,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  breadcrumb: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#34495e',
  },
  breadcrumbText: {
    color: '#bdc3c7',
    fontSize: 12,
  },
  breadcrumbSeparator: {
    color: '#bdc3c7',
    fontSize: 12,
  },
  breadcrumbActive: {
    color: '#3498db',
    fontSize: 12,
  },
  content: {
    padding: 15,
  },
  pageTitle: {
    marginBottom: 20,
  },
  pageTitleText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#00bcd4',
    letterSpacing: 0.5,
  },
  categoriesSection: {
    marginBottom: 20,
  },
  categoryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  cardHeader: {
    padding: 15,
    backgroundColor: '#ecf0f1',
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  categoriesContainer: {
    padding: 15,
    backgroundColor: '#ffffff',
  },
  categoryItem: {
    marginBottom: 12,
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    marginRight: 10,
    color: '#7f8c8d',
    fontSize: 16,
    lineHeight: 20,
    marginTop: 2,
  },
  categoryTextContainer: {
    flex: 1,
  },
  categoryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  categoryTitle: {
    color: '#2c3e50',
    fontSize: 14,
    lineHeight: 20,
    marginRight: 8,
  },
  newBadge: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
  },
  newBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default CareersEmploymentNews;