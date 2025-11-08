import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { JSX } from 'react';

type ExpandedSections = {
    [key: string]: boolean;
};

type SubjectTitles = string[];

// A generic type for structures where keys map to either string arrays or another nested object
type NestedSubjectMap = {
  [key: string]: SubjectTitles | NestedSubjectMap;
};

interface CourseDetails {
  instructor: string;
  subjects: NestedSubjectMap;
}

// A flexible type that covers both junior and degree college data structures
type CollegeDataStructure = {
  [departmentName: string]: CourseDetails;
};

interface CourseSectionProps {
  courseName: string;
  courseData: CourseDetails;
  sectionPrefix: string;
}


const OnlineTeaching = () => {
  const [expandedSections, setExpandedSections] = useState<ExpandedSections>({});

  const toggleSection = (sectionKey :string) :void => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const handleLinkPress = (url :string) => {
    if (url && url !== '#') {
      Linking.openURL(url).catch(err => 
        console.error('Error opening URL:', err)
      );
    }
  };

  // Define teaching content data structure
  const degreeCollegeData :CollegeDataStructure = {
    'AEC (ABILITY ENHANCEMENT COURSE)': {
      instructor: 'DR. ANSARPASHA SHAIKH',
      subjects: {
        'AEC': [
          'AEC HINDI LECTURE 1: Introduction to Language Skills in Hindi',
          'AEC HINDI LECTURE 2: Meaning of Language Skills',
        ]
      }
    },
    'COMMERCE': {
      instructor: 'MRS. FARHAT HASAN',
      subjects: {
        'COMMERCE': []
      }
    },
    'ACCOUNTANCY': {
      instructor: 'DR. (MRS.) MASOOMA SAYED',
      subjects: {
        'VOCATIONAL SKILLS IN ACCOUNTING': [
          'VOCATIONAL SKILLS IN ACCOUNTING in FYBCOM SEM 2'
        ]
      }
    },
    'ZOOLOGY': {
      instructor: 'MRS. SABA SHADAB RAIS',
      subjects: {
        'FYBSC': [
          'Laboratory Safety, Units & Measurements, Paper 2, Unit 2',
          'FYBSC',
          'Fishery Biology (Fish Marketing), Sem 5, Unit 7',
          'Applied Haematology, Paper 2, Unit 2',
          'Fishery Biology (Quality Control and Packaging), Unit 6',
          'Serux, Paper 1, Unit 4',
          'Basic Immunology, Paper 1, Unit 3',
          'SYBSC',
          'Parasitology, Sem 3, Paper 3, Unit 2',
          'Respiration & Circulation, Paper 2, Unit 2',
          'Chromosomes and Heredity, Paper 1, Unit 2',
          'Fundamentals of Genetics, Paper 1, Unit 1',
        ]
      }
    },
    'PHYSICS': {
      instructor: 'PROF. VISHWAS DESHMUKH',
      subjects: {
        'TYBSC - ELECTRONICS': {
          'Logic Family': [
            'Lecture 1',
            'Lecture 2',
            'Lecture 3',
          ],
          'Thyristors': [
            'Lecture 1',
            'Lecture 2',
            'Lecture 3',
            'Lecture 4',
            'Lecture 5',
          ],
          'Regulated Power Supply': [
            'Lecture 1',
            'Lecture 2',
            'Lecture 3',
          ],
          'Transistor Multivibrator': [
            'Lecture 1',
            'Lecture 2',
            'Lecture 3',
            'Lecture 4',
          ],
          'IC 555 Timer': [
            'Lecture 1',
            'Lecture 2',
            'Lecture 3',
            'Lecture 4',
          ]
        }
      }
    }
  };

  const juniorCollegeData :CollegeDataStructure= {
    'HINDI': {
      instructor: 'MR. ASHOK KUMAR SINGH',
      subjects: {
        '12TH STANDARD': [
          'Hindi Vivek Bharti'
        ]
      }
    }
  };

  const renderLectureItem = (lecture: string, index: number): JSX.Element => (
    <TouchableOpacity
      key={index}
      style={styles.lectureItem}
      onPress={() => handleLinkPress('#')}
    >
      <Text style={styles.lectureBullet}>•</Text>
      <Text style={styles.lectureName}>{lecture}</Text>
    </TouchableOpacity>
  );

  const renderSubtopics = (subtopics :NestedSubjectMap, parentKey :string) => {
    return Object.entries(subtopics).map(([topicName, lectures]) => (
      <View key={topicName} style={styles.subtopicSection}>
        <TouchableOpacity
          style={styles.subtopicHeader}
          onPress={() => toggleSection(`${parentKey}-${topicName}`)}
        >
          <Text style={styles.subtopicName}>{topicName}</Text>
        </TouchableOpacity>
        {expandedSections[`${parentKey}-${topicName}`] && (
          <View style={styles.lecturesContainer}>
            {Array.isArray(lectures) && lectures.length > 0 ? (
              lectures.map((lecture, index) => renderLectureItem(lecture, index))
            ) : (
              <Text style={styles.noContent}>No lectures available yet</Text>
            )}
          </View>
        )}
      </View>
    ));
  };

  const renderCourseSection = ({ courseName, courseData, sectionPrefix }: CourseSectionProps) => {
    const sectionKey = `${sectionPrefix}-${courseName}`;
    
    return (
      <View key={courseName} style={styles.courseSection}>
        <TouchableOpacity
          style={styles.courseHeader}
          onPress={() => toggleSection(sectionKey)}
        >
          <Text style={styles.courseName}>{courseName}</Text>
        </TouchableOpacity>
        
        {expandedSections[sectionKey] && (
          <View style={styles.courseContent}>
            <Text style={styles.instructorName}>{courseData.instructor}</Text>
            
            {Object.entries(courseData.subjects).map(([subjectName, content]) => {
              const subjectKey = `${sectionKey}-${subjectName}`;
              
              return (
                <View key={subjectName} style={styles.subjectSection}>
                  <TouchableOpacity
                    style={styles.subjectHeader}
                    onPress={() => toggleSection(subjectKey)}
                  >
                    <Text style={styles.subjectName}>{subjectName}</Text>
                  </TouchableOpacity>
                  
                  {expandedSections[subjectKey] && (
                    <View style={styles.subjectContent}>
                      {/* Check if content is an object (nested topics) or array (direct lectures) */}
                      {typeof content === 'object' && !Array.isArray(content) ? (
                        renderSubtopics(content, subjectKey)
                      ) : Array.isArray(content) && content.length > 0 ? (
                        content.map((lecture, index) => renderLectureItem(lecture, index))
                      ) : (
                        <Text style={styles.noContent}>No content available yet</Text>
                      )}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ONLINE TEACHING</Text>
      </View>
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.breadcrumb}>
          <Text style={styles.breadcrumbText}>Homepage</Text>
          <Text style={styles.breadcrumbSeparator}> / </Text>
          <Text style={styles.breadcrumbActive}>Online Teaching</Text>
        </View>

        <View style={styles.content}>
          {/* Degree College Section */}
          <View style={styles.mainSection}>
            <TouchableOpacity
              style={styles.mainSectionHeader}
              onPress={() => toggleSection('degree-college')}
            >
              <Text style={styles.mainSectionTitle}>DEGREE COLLEGE</Text>
            </TouchableOpacity>
            
            {expandedSections['degree-college'] && (
              <View style={styles.mainSectionContent}>
                {Object.entries(degreeCollegeData).map(([courseName, courseData]) => 
                  renderCourseSection({ courseName, courseData, sectionPrefix: 'degree' })
                )}
              </View>
            )}
          </View>

          {/* Junior College Section */}
          <View style={styles.mainSection}>
            <TouchableOpacity
              style={styles.mainSectionHeader}
              onPress={() => toggleSection('junior-college')}
            >
              <Text style={styles.mainSectionTitle}>JUNIOR COLLEGE</Text>
            </TouchableOpacity>
            
            {expandedSections['junior-college'] && (
              <View style={styles.mainSectionContent}>
                {Object.entries(juniorCollegeData).map(([courseName, courseData]) => 
                  renderCourseSection({ courseName, courseData, sectionPrefix: 'junior' })
                )}
              </View>
            )}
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
  mainSection: {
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
  mainSectionHeader: {
    padding: 15,
    backgroundColor: '#34495e',
  },
  mainSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  mainSectionContent: {
    padding: 10,
    backgroundColor: '#f8f9fa',
  },
  courseSection: {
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
  courseHeader: {
    padding: 15,
    backgroundColor: '#ecf0f1',
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  courseContent: {
    padding: 15,
    backgroundColor: '#ffffff',
  },
  instructorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 15,
    textAlign: 'center',
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 3,
  },
  subjectSection: {
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 3,
    overflow: 'hidden',
  },
  subjectHeader: {
    padding: 12,
    backgroundColor: '#f1f2f6',
    borderLeftWidth: 3,
    borderLeftColor: '#e74c3c',
  },
  subjectName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  subjectContent: {
    padding: 10,
    backgroundColor: '#f8f9fa',
  },
  subtopicSection: {
    marginBottom: 8,
    backgroundColor: '#ffffff',
    borderRadius: 3,
    overflow: 'hidden',
  },
  subtopicHeader: {
    padding: 10,
    backgroundColor: '#e8eaed',
    borderLeftWidth: 2,
    borderLeftColor: '#9b59b6',
  },
  subtopicName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2c3e50',
  },
  lecturesContainer: {
    padding: 8,
    backgroundColor: '#ffffff',
  },
  lectureItem: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingLeft: 10,
  },
  lectureBullet: {
    marginRight: 10,
    color: '#7f8c8d',
    fontSize: 16,
    lineHeight: 20,
  },
  lectureName: {
    flex: 1,
    color: '#2c3e50',
    fontSize: 14,
    lineHeight: 20,
  },
  noContent: {
    color: '#95a5a6',
    fontSize: 14,
    fontStyle: 'italic',
    paddingLeft: 10,
  },
});

export default OnlineTeaching;