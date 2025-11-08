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

interface Article {
  title: string;
  source: string;
  date: string;
}

const NewspaperArticles = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleDropdown = () => {
    setIsExpanded(prev => !prev);
  };

  const handleArticlePress = (url :string) => {
    if (url && url !== '#') {
      Linking.openURL(url).catch(err => 
        console.error('Error opening URL:', err)
      );
    }
  };

  // Newspaper Articles Data
  const articlesData :Article[] = [
    { title: 'Artificial Intelligence & Education', source: 'Hindustan Times', date: '11.04.2025' },
    { title: 'Vibe Coding', source: 'The Hindu', date: '01.4.2025' },
    { title: 'Third Language', source: 'The Hindu', date: '01.4.2025' },
    { title: 'Rare Blood Cancer', source: 'The Hindu', date: '06.4.2025' },
    { title: 'Tourism', source: 'The Hindu', date: '06.4.2025' },
    { title: 'Teachers & Artificial Intelligence', source: 'The Indian Express', date: '09.4.2025' },
    { title: 'Sleep and Health', source: 'Times of India', date: '05.4.2025' },
    { title: 'Reserve Bank of India', source: 'Times of India', date: '01.4.2025' },
    { title: 'Artificial Intelligence & Corporate', source: 'Times of India', date: '04.2.2025' },
    { title: 'Deep Fakes', source: 'Hindustan Times', date: '03.12.2023' },
    { title: 'GATE Exam-New Additions', source: 'Times of India', date: '27.11.2023' },
    { title: 'Biodiversity in City Parks', source: 'Times of India', date: '26.11.2023' },
    { title: 'Plastic Recycling', source: 'Times of India', date: '25.11.2023' },
    { title: 'Artificial Intelligence & Humanity', source: 'Times of India', date: '24.11.2023' },
    { title: 'SWAYAM Enrollment', source: 'Times of India', date: '11.02.2023' },
    { title: 'Guns, UPSC Coaching, Kargikals', source: '', date: '09.02.2023 (Urdu)' },
    { title: 'Changing Future of Interest Search Bard/ /ChatGPT', source: 'Indian Express', date: '09.02.2023' },
    { title: 'RBI Policy', source: 'Indian Express', date: '09.02.2023' },
    { title: 'Budget 2023 The Regime', source: 'Hindustan Times', date: '02.02.2023' },
    { title: 'Benefits of Research', source: 'Times of India', date: '04.4.2022' },
    { title: 'Managers & Technology', source: 'Times of India', date: '04.4.2022' },
    { title: 'President Fund', source: 'Hindustan times, Indian Express', date: '01.4.2022' },
    { title: 'NEP Policy - Reappraising exams', source: 'Times of India', date: '01.4.2022' },
    { title: 'GIFT City', source: 'Times of India', date: '31.3.2022' },
    { title: 'UGC\'s Initiative on Industry Collaboration', source: 'Times of India', date: '28.3.2022' },
    { title: 'SET across Central University', source: 'Indian Express', date: '23.03.2022' },
    { title: 'Cryptocurrency__SIP_', source: 'Times_of_India', date: '22.3.2022' },
    { title: 'Digital, Tech, to sfte, reliance_of_Small_enterprise_', source: 'Times_of_India', date: '23.3.2022' },
    { title: 'JJ, School_of_Arts, to_be_Varsity_', source: 'Times_of_India', date: '23.03.2022' },
    { title: 'Professor_of_Practice, for_practical_knowledge_', source: 'Times_of_India', date: '21.03.2022' },
    { title: 'Scholarships, to_aid_Higher_Education_', source: 'Times_of_India', date: '21.3.2022' },
    { title: 'Prayer_', source: 'Times_of_India', date: '26.8.2019' },
    { title: 'Study_Abroad_', source: 'Times_of_India', date: '28.8.2019' },
    { title: 'Contamination_', source: 'Hindustan_Times', date: '28.8.2019' },
    { title: 'Acqui_hirings_', source: 'DNA', date: '29.8.19' },
    { title: 'Investment___Hindustan', source: 'Times', date: '29.8.2019' },
    { title: 'Critical_thinking__', source: 'Times_of_India', date: '09.9.2019' },
    { title: 'Early_Jobbers__', source: 'DNA', date: '09.9.2019' },
    { title: 'Digital_Innovations__', source: 'DNA', date: '10.9.2019' },
    { title: 'Global_Warming__', source: 'Hindustan_Times', date: '16.9.2019' },
    { title: 'Comparision_Economics_', source: 'Times', date: '20.9.19' },
    { title: 'Artificial_Intelligence', source: '07.12.19, Times_of_India', date: '' },
    { title: 'Water_10.12.19', source: 'Times_of_India', date: '' },
    { title: 'Anger_management', source: '09.12.19, Times_of_India', date: '' },
    { title: 'Cyber_security', source: '09.12.19, Times_of_India', date: '' },
    { title: 'Careers', source: '09.12.19, Times_of_India', date: '' },
    { title: 'Tax_Laws', source: '09.12.19_for_Economics, Times', date: '' },
    { title: 'Data_Protection', source: '10.12.19_Economics, Times', date: '' },
    { title: 'Education', source: '10.12.19, Times_of_India', date: '' },
    { title: 'E-Commerce', source: '30.12.2019, Hindustan, Times', date: '' },
  ];

  const renderArticleItem = (article :Article, index :number) => (
    <TouchableOpacity
      key={index}
      style={styles.articleItem}
      onPress={() => handleArticlePress('#')}
    >
      <View style={styles.articleContent}>
        <Text style={styles.bullet}>•</Text>
        <View style={styles.articleTextContainer}>
          <Text style={styles.articleTitle}>{article.title}</Text>
          {article.source && article.date && (
            <Text style={styles.articleMeta}>
              {article.source}, {article.date}
            </Text>
          )}
          {article.source && !article.date && (
            <Text style={styles.articleMeta}>{article.source}</Text>
          )}
          {!article.source && article.date && (
            <Text style={styles.articleMeta}>{article.date}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>NEWSPAPER ARTICLES</Text>
      </View>
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.breadcrumb}>
          <Text style={styles.breadcrumbText}>Homepage</Text>
          <Text style={styles.breadcrumbSeparator}> / </Text>
          <Text style={styles.breadcrumbActive}>Newspaper Articles</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.articlesSection}>
            <View style={styles.articleCard}>
              <TouchableOpacity
                style={styles.cardHeader}
                onPress={toggleDropdown}
              >
                <Text style={styles.cardTitle}>Newspaper Articles</Text>
              </TouchableOpacity>
              {isExpanded && (
                <View style={styles.articlesContainer}>
                  {articlesData.map((article, index) => 
                    renderArticleItem(article, index)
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
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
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
  articlesSection: {
    marginBottom: 20,
  },
  articleCard: {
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
  articlesContainer: {
    padding: 15,
    backgroundColor: '#ffffff',
  },
  articleItem: {
    marginBottom: 12,
  },
  articleContent: {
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
  articleTextContainer: {
    flex: 1,
  },
  articleTitle: {
    color: '#2c3e50',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 2,
  },
  articleMeta: {
    color: '#7f8c8d',
    fontSize: 12,
    lineHeight: 18,
    fontStyle: 'italic',
  },
});

export default NewspaperArticles;