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

interface ContentItem {
  title: string;
  course?: string;
  url: string;
}

interface AECContent {
  hindi: ContentItem[];
  openElectives: ContentItem[];
  fybcom: ContentItem[];
}

interface ContentData {
  researchWork: ContentItem[];
  conference: ContentItem[];
  aec: AECContent;
  mathCommerce: ContentItem[];
  commerce: ContentItem[];
  businessCommunication: ContentItem[];
  chemistry: ContentItem[];
}

interface ExpandedSections {
  [key: string]: boolean;
}

const EContentScreen: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState<ExpandedSections>({});

  const toggleSection = (section: string): void => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const openLink = (url: string): void => {
    if (url && url !== '#') {
      Linking.openURL(url).catch(err => 
        console.error('Error opening URL:', err)
      );
    }
  };

  const contentData: ContentData = {
    researchWork: [
      {
        title: 'DR. RAJENDRA CHAUDHARI: BIOSCIENCES ONLINE INSTITUTIONAL DEVELOPMENT PLAN UNDER COMPONENT 1: INSTITUTIONAL RESTRUCTURING AND EQUITY DEVELOPMENT',
        url: '#'
      },
      {
        title: 'DR. RAJENDRA CHAUDHARI: I.C.C. COPING TRACHEA',
        url: '#'
      },
      {
        title: 'MRS. SHOBHA S. L. DUBEY: Nutrition knowledge and practices of Indian Homemakers using Whatsapp photographs',
        url: '#'
      },
      {
        title: 'MRS. SHOBHA S. L. DUBEY: Analysis Of Women And Youngsters For Public And Children Use',
        url: '#'
      },
      {
        title: 'MRS. SHOBHA S. L. DUBEY: Effect Of Cool Tea Bioactive Early Cancer Remedy',
        url: '#'
      }
    ],
    conference: [
      {
        title: 'ABSTRACTS Online International Conference',
        url: '#'
      }
    ],
    aec: {
      hindi: [
        {
          title: 'DR.ANILKUMAR SHAH: Bhushan Kaushal Speech Skills',
          course: 'FIRST YEAR, NEP SEM 2',
          url: '#'
        },
        {
          title: 'DR.ANILKUMAR SHAH: Lekhani Kaushal (Writing Skills)',
          course: 'FIRST YEAR, NEP SEM 2',
          url: '#'
        }
      ],
      openElectives: [
        {
          title: 'DR.ANILKUMAR SHAH: Stress Management II',
          course: 'FYBCOM-OE 2',
          url: '#'
        }
      ],
      fybcom: [
        {
          title: 'DR.ANILKUMAR SHAH: Stress Management II',
          course: 'FYBCOM-OE 2',
          url: '#'
        }
      ]
    },
    mathCommerce: [
      {
        title: 'DR. ANILKUMAR AHMAD: Decision Theory Notes on Madhani Marathi Laghuvi Mimansa Report',
        course: 'FYBCOM SEM 1 UNIT 5',
        url: '#'
      },
      {
        title: 'DR. ANILKUMAR AHMAD: Decision Theory Under Risk Decision Tree',
        course: 'FYBCOM SEM 1 UNIT 5',
        url: '#'
      },
      {
        title: 'DR. ANILKUMAR AHMAD: Decision Theory Under Risk EMV and EOL',
        course: 'FYBCOM SEM 1 UNIT 5',
        url: '#'
      },
      {
        title: 'DR. ANILKUMAR AHMAD: Index Number Lecture Notes',
        course: 'FYBCOM SEM 2 UNIT 4',
        url: '#'
      },
      {
        title: 'DR. ANILKUMAR AHMAD: Time Series Notes',
        course: 'FYBCOM SEM 2 UNIT 4',
        url: '#'
      }
    ],
    commerce: [
      {
        title: 'DR.MUJEEB KHAN: Project Planning',
        course: 'SYBCOM SEM 3',
        url: '#'
      },
      {
        title: 'DR.MUJEEB KHAN: Advertising Agency',
        course: 'SYBCOM',
        url: '#'
      }
    ],
    businessCommunication: [
      {
        title: 'MS.NISHI (ARSHI SHEIKH): Group Discussions and Interviews',
        course: 'FYBCOM',
        url: '#'
      }
    ],
    chemistry: [
      {
        title: 'DR.MUJEEB CHAWDHARE: Electronics States and Terms',
        course: 'TYBSC',
        url: '#'
      }
    ]
  };

  interface SectionProps {
    title: string;
    children: React.ReactNode;
    sectionKey: string;
  }

  const Section: React.FC<SectionProps> = ({ title, children, sectionKey }) => (
    <View style={styles.section}>
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => toggleSection(sectionKey)}
        activeOpacity={0.7}
      >
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.expandIcon}>
          {expandedSections[sectionKey] ? '−' : '+'}
        </Text>
      </TouchableOpacity>
      {expandedSections[sectionKey] && (
        <View style={styles.sectionContent}>
          {children}
        </View>
      )}
    </View>
  );

  interface ContentLinkProps {
    item: ContentItem;
  }

  const ContentLink: React.FC<ContentLinkProps> = ({ item }) => (
    <TouchableOpacity
      style={styles.linkItem}
      onPress={() => openLink(item.url)}
      activeOpacity={0.7}
    >
      <Text style={styles.bulletPoint}>•</Text>
      <View style={styles.linkContent}>
        <Text style={styles.linkText}>{item.title}</Text>
        {item.course && (
          <Text style={styles.courseText}>{item.course}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>INSTITUTIONAL E-CONTENT</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>Homepage</Text>
        <Text style={styles.breadcrumbSeparator}> › </Text>
        <Text style={styles.breadcrumbActive}>Institutional E-Content</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.mainTitle}>INSTITUTIONAL E-CONTENT</Text>

          {/* Research Work */}
          <Section title="RESEARCH WORK" sectionKey="researchWork">
            <View style={styles.researchSection}>
              <Text style={styles.authorName}>DR. RAJENDRA CHAUDHARI</Text>
              {contentData.researchWork.slice(0, 2).map((item, index) => (
                <ContentLink key={index} item={item} />
              ))}
              
              <Text style={styles.authorName}>DR. NITESH JOSHI</Text>
              <Text style={styles.emptyText}>No content available</Text>
              
              <Text style={styles.authorName}>MRS. SHOBHA S. L. DUBEY</Text>
              {contentData.researchWork.slice(2).map((item, index) => (
                <ContentLink key={index} item={item} />
              ))}
            </View>
          </Section>

          {/* Conference */}
          <Section title="CONFERENCE" sectionKey="conference">
            {contentData.conference.map((item, index) => (
              <ContentLink key={index} item={item} />
            ))}
          </Section>

          {/* AEC (Ability Enhancement Course) */}
          <Section title="AEC ( ABILITY ENHANCEMENT COURSE)" sectionKey="aec">
            <View style={styles.subsection}>
              <Text style={styles.subsectionTitle}>AEC HINDI</Text>
              {contentData.aec.hindi.map((item, index) => (
                <ContentLink key={index} item={item} />
              ))}
            </View>

            <View style={styles.subsection}>
              <Text style={styles.subsectionTitle}>OE(OPEN ELECTIVES)</Text>
              {contentData.aec.openElectives.map((item, index) => (
                <ContentLink key={index} item={item} />
              ))}
            </View>

            <View style={styles.subsection}>
              <Text style={styles.subsectionTitle}>FYBCOM</Text>
              {contentData.aec.fybcom.map((item, index) => (
                <ContentLink key={index} item={item} />
              ))}
            </View>
          </Section>

          {/* Mathematics - Commerce */}
          <Section title="MATHEMATICS - COMMERCE" sectionKey="mathCommerce">
            {contentData.mathCommerce.map((item, index) => (
              <ContentLink key={index} item={item} />
            ))}
          </Section>

          {/* Commerce */}
          <Section title="COMMERCE" sectionKey="commerce">
            {contentData.commerce.map((item, index) => (
              <ContentLink key={index} item={item} />
            ))}
          </Section>

          {/* Environmental Studies */}
          <Section title="ENVIRONMENTAL STUDIES" sectionKey="environmental">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          {/* Business Communication */}
          <Section title="BUSINESS COMMUNICATION" sectionKey="businessComm">
            {contentData.businessCommunication.map((item, index) => (
              <ContentLink key={index} item={item} />
            ))}
          </Section>

          {/* Business Economics */}
          <Section title="BUSINESS ECONOMICS" sectionKey="businessEcon">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          {/* Other Sections */}
          <Section title="ACCOUNTANCY" sectionKey="accountancy">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="BOTANY" sectionKey="botany">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="MATHEMATICS - SCIENCE" sectionKey="mathScience">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="PHYSICS" sectionKey="physics">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="CHEMISTRY" sectionKey="chemistry">
            {contentData.chemistry.map((item, index) => (
              <ContentLink key={index} item={item} />
            ))}
          </Section>

          <Section title="ZOOLOGY" sectionKey="zoology">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="COMPUTER SCIENCE" sectionKey="computerScience">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="ENGLISH" sectionKey="english">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="HINDI" sectionKey="hindi">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="SOCIOLOGY" sectionKey="sociology">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="BMM/BAMMC" sectionKey="bmm">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="BBI" sectionKey="bbi">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="BAF" sectionKey="baf">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="BMS" sectionKey="bms">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="COMMERCE - JUNIOR COLLEGE" sectionKey="commerceJC">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>

          <Section title="SCIENCE - JUNIOR COLLEGE" sectionKey="scienceJC">
            <Text style={styles.emptyText}>No content available</Text>
          </Section>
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
    backgroundColor: '#2c3e50',
    paddingVertical: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  },
  breadcrumb: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  breadcrumbText: {
    color: '#666',
    fontSize: 14,
  },
  breadcrumbSeparator: {
    color: '#666',
    fontSize: 14,
  },
  breadcrumbActive: {
    color: '#3498db',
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
    marginBottom: 15,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionHeader: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2c3e50',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  expandIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
  },
  sectionContent: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fafafa',
  },
  researchSection: {
    gap: 10,
  },
  authorName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2c3e50',
    marginTop: 15,
    marginBottom: 8,
  },
  subsection: {
    marginBottom: 20,
  },
  subsectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  linkItem: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  bulletPoint: {
    color: '#3498db',
    fontSize: 16,
    marginRight: 10,
    marginTop: 2,
  },
  linkContent: {
    flex: 1,
  },
  linkText: {
    color: '#3498db',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 3,
  },
  courseText: {
    color: '#7f8c8d',
    fontSize: 12,
    fontStyle: 'italic',
  },
  emptyText: {
    color: '#95a5a6',
    fontSize: 13,
    fontStyle: 'italic',
    paddingVertical: 8,
  },
});

export default EContentScreen;