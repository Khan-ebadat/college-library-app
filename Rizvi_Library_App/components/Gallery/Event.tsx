import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

interface Activity {
  title: string;
  date?: string;
}

interface YearSection {
  year: string;
  title: string;
  activities?: Activity[];
  isExpandable: boolean;
}

const EventsScreen: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    '2025-26': true, // Default expanded
  });

  const toggleSection = (sectionKey: string): void => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const eventsData: YearSection[] = [
    {
      year: '2025-26',
      title: 'ACTIVITIES 2025-26',
      isExpandable: true,
      activities: [
        { title: 'Vachan Prerna Diwas', date: '15.10.2025' },
        { title: 'Library Orientation: Junior College', date: '17th to 30th September 2025' },
        { title: 'Book Review Presentation: Best Practice', date: 'September 2025' },
        { title: 'Book Review Presentation: Best Practice', date: 'July to August 2025' },
        { title: 'Library Orientation: Degree College', date: '4th to 11th August 2025' },
        { title: 'National Librarian\'s Day: Session on Crafting & Presenting Book Review', date: '12.8.25' },
        { title: 'Library Appreciation: Degree & Junior College', date: '28th & 30th July, 2025' },
        { title: 'Book Review Presentation: Best Practice', date: '10.7.25' },
        { title: 'Library Orientation of Teachers', date: '24th to 27th June 2025' },
        { title: 'SWAYAM Online Courses', date: '23.7.2025' }
      ]
    },
    {
      year: '2024-25',
      title: 'ACTIVITIES 2024-25',
      isExpandable: true,
      activities: []
    },
    {
      year: '2023-24',
      title: 'ACTIVITIES 2023-24',
      isExpandable: true,
      activities: []
    },
    {
      year: '2022-23',
      title: 'ACTIVITIES 2022-23',
      isExpandable: true,
      activities: []
    },
    {
      year: '2021-22',
      title: 'ACTIVITIES 2021-22',
      isExpandable: true,
      activities: []
    },
    {
      year: '2020-21',
      title: 'ACTIVITIES 2020-21',
      isExpandable: true,
      activities: []
    },
    {
      year: '2019-20',
      title: 'ACTIVITIES 2019-20',
      isExpandable: true,
      activities: []
    }
  ];

  const specialEvents: YearSection[] = [
    {
      year: '2018-19',
      title: 'YR 2018-19 | LECTURE ON RESEARCH IN DIGITAL ENVIRONMENT: INSIGHTS FOR ENHANCED PRODUCTIVITY, 18.02.2019',
      isExpandable: true,
      activities: []
    },
    {
      year: '2017-18',
      title: 'YR 2017-18 | LECTURE ON E-RESOURCES ACCESS AND USE, 13.01.2018',
      isExpandable: true,
      activities: []
    },
    {
      year: '2016-17',
      title: 'YR 2016-2017 | BOOK EXHIBITION CUM SALE, 30TH& 31 JANUARY, 2017',
      isExpandable: true,
      activities: []
    },
    {
      year: '2015-16',
      title: 'YR 2015-2016 | COLLAGE COMPETITION ON NATURE, 16 .9.2015',
      isExpandable: true,
      activities: [
        { title: 'Nature Competition' }
      ]
    }
  ];

  interface ActivityItemProps {
    activity: Activity;
  }

  const ActivityItem: React.FC<ActivityItemProps> = ({ activity }) => (
    <View style={styles.activityItem}>
      <Text style={styles.bulletPoint}>•</Text>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>
          {activity.title}
          {activity.date && <Text style={styles.activityDate}>, {activity.date}</Text>}
        </Text>
      </View>
    </View>
  );

  interface EventSectionProps {
    section: YearSection;
  }

  const EventSection: React.FC<EventSectionProps> = ({ section }) => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => section.isExpandable && toggleSection(section.year)}
        activeOpacity={section.isExpandable ? 0.7 : 1}
      >
        <Text style={styles.sectionTitle}>{section.title}</Text>
        {section.isExpandable && (
          <Text style={styles.expandIcon}>
            {expandedSections[section.year] ? '−' : '+'}
          </Text>
        )}
      </TouchableOpacity>
      {section.isExpandable && expandedSections[section.year] && (
        <View style={styles.sectionContent}>
          {section.activities && section.activities.length > 0 ? (
            section.activities.map((activity, index) => (
              <ActivityItem key={index} activity={activity} />
            ))
          ) : (
            <Text style={styles.emptyText}>No activities listed</Text>
          )}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>EVENTS</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>Homepage</Text>
        <Text style={styles.breadcrumbSeparator}> › </Text>
        <Text style={styles.breadcrumbActive}>Events</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.mainTitle}>EVENTS</Text>

          {/* Regular Activities Sections */}
          {eventsData.map((section) => (
            <EventSection key={section.year} section={section} />
          ))}

          {/* Special Events Sections */}
          {specialEvents.map((section) => (
            <EventSection key={section.year} section={section} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  hero: {
    backgroundColor: '#4a4a4a',
    paddingVertical: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 3,
    textAlign: 'center',
  },
  breadcrumb: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#2c2c2c',
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  breadcrumbText: {
    color: '#aaa',
    fontSize: 14,
  },
  breadcrumbSeparator: {
    color: '#aaa',
    fontSize: 14,
  },
  breadcrumbActive: {
    color: '#00bcd4',
    fontSize: 14,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 25,
    letterSpacing: 1,
  },
  section: {
    marginBottom: 2,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  sectionHeader: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    flex: 1,
    paddingRight: 10,
  },
  expandIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
  },
  sectionContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fafafa',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  activityItem: {
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: 5,
  },
  bulletPoint: {
    color: '#333',
    fontSize: 16,
    marginRight: 10,
    marginTop: 2,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    color: '#333',
    fontSize: 14,
    lineHeight: 22,
  },
  activityDate: {
    color: '#666',
    fontSize: 14,
  },
  emptyText: {
    color: '#999',
    fontSize: 13,
    fontStyle: 'italic',
  },
});

export default EventsScreen;