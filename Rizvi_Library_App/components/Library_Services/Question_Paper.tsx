import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import type { JSX } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

type PaperItem = string[];
type StreamPapers = {
  [streamName: string]: PaperItem
}

type QuestionPapersData = {
  [key: string]: StreamPapers | PaperItem
}

const QuestionPapers = () => {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});

  const toggleSection = (sectionKey: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const handleDownload = (url :string) => {
    Linking.openURL(url).catch(err => 
      console.error('Error opening URL:', err)
    );
  };

  // Define question papers data structure
  const questionPapersData :QuestionPapersData = {
    'Class 11': {
      'ARTS': [
        '11TH ARTS ANNUAL EXAM MARCH 2025',
        '11TH ARTS 1ST TERMINAL DECEMBER 2024',
        '11TH ARTS ANNUAL EXAM MARCH 2024',
        '11TH ARTS 1ST TERMINAL DECEMBER 2023',
        '11TH ARTS UNIT TEST OCTOBER 2023',
        '11TH ARTS UNIT TEST SEPTEMBER 2019',
        '11TH ARTS TERMINAL OCTOBER 2019',
        '11TH ARTS OCTOBER TERM 2016',
        '11TH LANGUAGE OCTOBER TERM 2016',
        '11TH ARTS JANUARY II UNIT TEST 2017',
        '11TH ARTS ANNUAL APRIL 2017',
        '11TH ARTS OCTOBER TERM 2017',
        // Add more ARTS papers here in future
      ],
      'SCIENCE': [
        '11TH SCIENCE ANNUAL EXAM MARCH 2025',
        '11TH SCIENCE 1ST TERMINAL DECEMBER 2024',
        '11TH SCIENCE ANNUAL EXAM MARCH 2024',
        '11TH SCIENCE 1ST TERMINAL DECEMBER 2023',
        '11TH SCIENCE UNIT TEST OCTOBER 2023',
        '11TH MCVC TERMINAL OCTOBER 2019',
        '11TH SCIENCE UNIT TEST SEPTEMBER 2019',
        '11TH SCIENCE TERMINAL OCTOBER 2019',
        '11TH SCIENCE OCTOBER TERM 2016',
        '11TH SCIENCE OCTOBER TERM 2017',
        '11TH SCIENCE JANUARY II UNIT TEST 2017',
        '11TH SCIENCE ANNUAL APRIL 2017',
        // Add more SCIENCE papers here in future
      ],
      'COMMERCE': [
        '11TH COMMERCE ANNUAL EXAM MARCH 2025',
        '11TH COMMERCE 1ST TERMINAL DECEMBER 2024',
        '11TH COMMERCE ANNUAL EXAM MARCH 2024',
        '11TH COMMERCE 1ST TERMINAL DECEMBER 2023',
        '11TH COMMERCE UNIT TEST OCTOBER 2023',
        '11TH COMMERCE UNIT TEST SEPTEMBER 2019',
        '11TH COMMERCE TERMINAL OCTOBER 2019',
        '11TH COMMERCE OCTOBER TERM 2016',
        '11TH COMMERCE JANUARY II UNIT TEST 2017',
        '11TH COMMERCE ANNUAL APRIL 2017',
        '11TH COMMERCE OCTOBER TERM 2017',
        // Add more COMMERCE papers here in future
      ],
    },
    'Class 12': {
      'ARTS': [
        // Add papers here in future
      ],
      'SCIENCE': [
        // Add papers here in future
      ],
      'COMMERCE': [
        // Add papers here in future
      ],
    },
    'Class FYBA': [
      'FYBA NEP SEM 2 APRIL 2025',
      'FYBA NEP SEM 1 NOVEMBER 2024',
      'FYBA SEM 2 APRIL 2024',
      'FYBA SEM 1 NOVEMBER 2023',
      'FYBA SEM 2 APRIL 2023',
      'FYBA SEM 1 DECEMBER 2022',
      'FYBA SEM 2 APRIL 2022',
      'FYBA SEM 1 NOVEMBER 2019',
      'FYBA SEM 2 APRIL 2019',
      'FYBA SEM 1 NOV 2018',
      'FYBA SEM 2 MARCH 2018',
      'FYBA SEM 1 NOV 2017',
      'FYBA SEM 2 MARCH 2017',
      'FYBA SEM 1 OCT 2016',
      // Add more papers here in future
    ],
    'Class FYBcom': [
      // Add papers here in future
    ],
    'Class FYBSC': [
      // Add papers here in future
    ],
    'Class SYBA': [
      // Add papers here in future
    ],
    'Class SYBcom': [
      // Add papers here in future
    ],
    'Class SYBSC': [
      // Add papers here in future
    ],
    'Class TYBA': [
      // Add papers here in future
    ],
    'Class TYBcom': [
      // Add papers here in future
    ],
    'Class TYBSC': [
      // Add papers here in future
    ],
  };

  // Self Finance Papers Section Data
  const selfFinanceCourses :QuestionPapersData = {
    'Class First Year': {
      'BAF': [
        'FYBAF NEP SEM 2 APRIL 2025',
        'FYBAF NEP SEM 1 [Nov 2024]',
        'FYBAF SEM 2 [April 2024]',
        // Add more BAF papers here in future
      ],
      'BBI': [
        'FYBBI NEP SEM 2 APRIL 2025',
        'FYBBI NEP SEM 1 [Nov 2024]',
        // Add more BBI papers here in future
      ],
      'BAMMC': [
        'FYBAMMC NEP SEM 2 APRIL 2025',
        'FYBAMMC NEP SEM 1 [Nov 2024]',
        // Add more BAMMC papers here in future
      ],
      'BMS': [
        'FYBMS NEP SEM 2 APRIL 2025',
        'FYBMS NEP SEM 1 [Nov 2024]',
        // Add more BMS papers here in future
      ],
    },
    'Class MCOM': [
      'MCOM SEM-4 [MAR 2023]',
      'MCOM SEM-3 [FEB 2024]',
      'MCOM SEM-3 [FEB 2023]',
      'MCOM SEM-2 [JULY 2023]',
      'MCOM SEM-1 [FEB 2024] NEP',
      'MCOM SEM-1 [FEB 2023]',
      // Add more MCOM papers here in future
    ],
    'Class Second Year': {
      'BAF': [
        // Add papers here in future
      ],
      'BBI': [
        // Add papers here in future
      ],
      'BAMMC': [
        // Add papers here in future
      ],
      'BMS': [
        // Add papers here in future
      ],
    },
    'Class Third Year': {
      'BAF': [
        // Add papers here in future
      ],
      'BBI': [
        // Add papers here in future
      ],
      'BAMMC': [
        // Add papers here in future
      ],
      'BMS': [
        // Add papers here in future
      ],
    },
  };

  const renderPaperItem = (paper :any, index :number) => (
    <TouchableOpacity
      key={index}
      style={styles.paperItem}
      onPress={() => handleDownload('#')}
    >
      <Text style={styles.paperBullet}>•</Text>
      <Text style={styles.paperName}>{paper}</Text>
    </TouchableOpacity>
  );

  const renderSection = (
    sectionName: string,
    sectionKey: string,
    data: PaperItem | StreamPapers
  ): JSX.Element => (
    <View key={sectionKey} style={styles.classSection}>
      <TouchableOpacity
        style={styles.classHeader}
        onPress={() => toggleSection(sectionKey)}
      >
        <Text style={styles.className}>{sectionName}</Text>
      </TouchableOpacity>
      {expandedSections[sectionKey] && (
        <View style={styles.papersContainer}>
          {/* Check if data is an array (like FYBA) or an object (like Class 11 with streams) */}
          {Array.isArray(data) ? (
            data.length > 0 ? (
              data.map((paper: string, index: number) => renderPaperItem(paper, index))
            ) : (
              <Text style={styles.noPapers}>No papers available yet</Text>
            )
          ) : (
            // Handle nested structure (like Class 11 -> ARTS/SCIENCE/COMMERCE)
            Object.entries(data).map(([streamName, papers]: [string, PaperItem]) => (
              <View key={streamName} style={styles.streamSection}>
                <TouchableOpacity
                  style={styles.streamHeader}
                  onPress={() => toggleSection(`${sectionKey}-${streamName}`)}
                >
                  <Text style={styles.streamName}>{streamName}</Text>
                </TouchableOpacity>
                {expandedSections[`${sectionKey}-${streamName}`] && (
                  <View style={styles.streamPapersContainer}>
                    {papers && papers.length > 0 ? (
                      papers.map((paper: string, index: number) => renderPaperItem(paper, index))
                    ) : (
                      <Text style={styles.noPapers}>No papers available yet</Text>
                    )}
                  </View>
                )}
              </View>
            ))
          )}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>QUESTION PAPERS</Text>
      </View>
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.breadcrumb}>
          <Text style={styles.breadcrumbText}>Homepage</Text>
          <Text style={styles.breadcrumbSeparator}> / </Text>
          <Text style={styles.breadcrumbActive}>Question Papers</Text>
        </View>

        <View style={styles.content}>
          {/* Regular Question Papers Section */}
          <View style={styles.regularSection}>
            {Object.entries(questionPapersData).map(([className, data]) => 
              renderSection(className, className, data)
            )}
          </View>

          {/* Self Finance Papers Section */}
          <View style={styles.selfFinanceSection}>
            <Text style={styles.sectionTitle}>SELF FINANCE PAPERS SECTION</Text>
            
            {Object.entries(selfFinanceCourses).map(([yearOrCourseName, data]) => {
              // Check if it's MCOM (has array of papers directly)
              if (Array.isArray(data)) {
                return renderSection(yearOrCourseName, `sf-${yearOrCourseName}`, data);
              }
              
              // Otherwise it's a year with nested courses
              return (
                <View key={yearOrCourseName}>
                  <View style={styles.yearSection}>
                    <TouchableOpacity
                      style={styles.yearHeader}
                      onPress={() => toggleSection(yearOrCourseName)}
                    >
                      <Text style={styles.yearTitle}>{yearOrCourseName}</Text>
                    </TouchableOpacity>
                    
                    {expandedSections[yearOrCourseName] && (
                      <View style={styles.coursesContainer}>
                        {Object.entries(data).map(([courseName, papers]) => 
                          renderSection(courseName, `${yearOrCourseName}-${courseName}`, papers)
                        )}
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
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
  regularSection: {
    marginBottom: 20,
  },
  classSection: {
    marginBottom: 10,
    backgroundColor: '#ffffff',
    borderRadius: 5,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  classHeader: {
    padding: 15,
    backgroundColor: '#ecf0f1',
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  className: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  papersContainer: {
    padding: 15,
    backgroundColor: '#ffffff',
  },
  // New styles for stream sections
  streamSection: {
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 3,
    overflow: 'hidden',
  },
  streamHeader: {
    padding: 12,
    backgroundColor: '#f1f2f6',
    borderLeftWidth: 3,
    borderLeftColor: '#e74c3c',
  },
  streamName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  streamPapersContainer: {
    padding: 10,
    backgroundColor: '#f8f9fa',
  },
  paperItem: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingLeft: 10,
  },
  paperBullet: {
    marginRight: 10,
    color: '#7f8c8d',
    fontSize: 16,
    lineHeight: 20,
  },
  paperName: {
    flex: 1,
    color: '#2c3e50',
    fontSize: 14,
    lineHeight: 20,
  },
  noPapers: {
    color: '#95a5a6',
    fontSize: 14,
    fontStyle: 'italic',
    paddingLeft: 10,
  },
  selfFinanceSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#3498db',
  },
  yearSection: {
    marginBottom: 15,
    backgroundColor: '#ffffff',
    borderRadius: 5,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  yearHeader: {
    padding: 15,
    backgroundColor: '#e8eaed',
  },
  yearTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#34495e',
  },
  coursesContainer: {
    padding: 10,
    backgroundColor: '#f8f9fa',
  },
});

export default QuestionPapers;