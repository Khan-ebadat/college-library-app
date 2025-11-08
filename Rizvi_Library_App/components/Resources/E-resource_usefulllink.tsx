import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';

type Data = {
  name: string;
  link: string;
};

const UsefulLinksScreen = () => {
  const openLink = (url :string) => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  const thesisData :Data[] = [
    { name: 'Shodhganga', link: 'http://shodhganga.inflibnet.ac.in/' },
    { name: 'Shodhgangotri', link: 'http://shodhgangotri.inflibnet.ac.in/' },
    { name: 'Indian Catalogue of Thesis', link: 'https://indcat.inflibnet.ac.in/https://w.sibi.edu/thesis' },
    { name: 'Google Scholar', link: 'https://www.scholar.google.com' },
    { name: 'Open Access Theses & Dissertations', link: 'https://oatd.org/' },
  ];

  const moocsData :Data[] = [
    { name: 'Swayam', link: 'https://swayam.gov.in/' },
    { name: 'Future learn', link: 'https://www.futurelearn.ac.in' },
    { name: 'Khan Academy', link: 'www.khanacademy.org' },
  ];

  const competitiveExamsData :Data[] = [
    { name: 'UPSC', link: 'http://usc.rlmit.org.in/psc-tnpsc.html' },
    { name: 'UPSC 2', link: 'https://www.rlmit.org/mdu-cbe/' },
    { name: 'UPSC 3', link: 'https://www.cgeprojects.ac.in/' },
    { name: 'UGCNET', link: 'www.ugcge.com' },
    { name: 'The Institute of Chartered Accountants of India', link: 'www.icai.org' },
  ];

  const educationData :Data[] = [
    { name: 'University Grants Commission (UGC)', link: 'https://www.ugc.ac.in' },
    { name: 'Study Abroad', link: 'https://www.studyabroad.com' },
    { name: 'Directorate of career universities', link: 'https://www.tncdu.ac.in/' },
    { name: 'Indian Council Technical Spel University (AICTE)', link: 'www.aicte-in.ac.in' },
    { name: 'eGyanKosh', link: 'https://www.egyankosh.ac.in' },
    { name: 'National Trades Skill HPM Council for education', link: 'https://www.nwgwedupedia.gov.in/' },
    { name: 'Virtual Labs', link: 'https://www.edu.in.in/' },
    { name: 'Lab Sanya', link: 'http://cdn.wn.lb/sheet.ac.in' },
    { name: 'VICTIM database', link: 'https://milson.in/knet.ac.in/' },
    { name: 'Manomond', link: 'https://web/conic.ac.center.com/' },
  ];

  const booksData :Data[] = [
    { name: 'Gutenberg Books', link: 'www.gutenberg.org' },
    { name: 'Digital Literacy Learning Resources', link: 'https://www.edtechlatinprises.com' },
    { name: 'Directory of Open Access Journals', link: 'https://doaj.org' },
    { name: 'Google Books', link: 'www.books.google.co.in' },
    { name: 'Modern Classics', link: 'https://www.vcu.rlsen.com/' },
    { name: 'Science Direct', link: 'https://www.sciencedirect.com' },
    { name: 'E Bud Reader/ TBK71B0N1', link: 'https://open.washington.fb/ebook.map' },
  ];

  const otherLinksData :Data[] = [
    { name: 'Employment Bureau India', link: 'https://www.drslstejobs.gov.in' },
    { name: 'TnPrivatejobs', link: 'https://tnprivatejobs.com' },
    { name: 'Academic Earth', link: 'www.academicearth.org' },
    { name: 'TED talks', link: 'www.ted.com' },
    { name: 'Census Bank', link: 'www.censusdata.gov.in' },
    { name: 'Maps of India', link: 'https://www.mapsofindia.com/' },
    { name: 'E-Newspaper', link: 'http://ezetospaper.org/' },
    { name: 'Govt. of India e- forms', link: 'https://www.ulgps.in/' },
    { name: 'Corona Vaccine - USA', link: 'www.cvvaccinfo.gov/' },
    { name: 'Laws', link: 'https://indianlw.org/' },
    { name: 'Jobs & Careers', link: 'www.smploymentsince.gov.in' },
    { name: 'Jobs & Careers', link: 'https://italiaparice.tn.infobnet.co.in/career-guidance' },
    { name: 'Jobs & Careers', link: 'https://www.nelleifohr.com/careers' },
  ];

  const renderSection = (title :string, data :Data[]) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={styles.headerCell}>SR.NO.</Text>
          <Text style={[styles.headerCell, styles.flex2]}>SUBJECTS</Text>
          <Text style={[styles.headerCell, styles.flex2]}>LINK</Text>
        </View>
        {data.map((item :Data, index :number) => (
          <View key={index} style={styles.tableRow}>
            <Text style={styles.cell}>{index + 1}</Text>
            <Text style={[styles.cell, styles.flex2]}>{item.name}</Text>
            <TouchableOpacity
              style={[styles.cell, styles.flex2, styles.linkCell]}
              onPress={() => openLink(item.link)}
            >
              <Text style={styles.link}>{item.link}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>USEFUL LINKS</Text>
      </View>

      {renderSection('THESIS AND DISSERTATIONS', thesisData)}
      {renderSection('MOOCS (Massive open online courses)', moocsData)}
      {renderSection('COMPETITIVE EXAMS', competitiveExamsData)}
      {renderSection('EDUCATION', educationData)}
      {renderSection('BOOKS AND JOURNALS', booksData)}
      {renderSection('OTHER USEFUL LINKS', otherLinksData)}

      <View style={styles.bottomSection}>
        <Text style={styles.bottomText}>
          CLICK for Online Teaching: Create Google Classroom
        </Text>
        <Text style={styles.bottomText}>
          CLICK for ICT Tools in Education
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4a5568',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  section: {
    marginVertical: 15,
    marginHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#00bcd4',
  },
  table: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 4,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#00bcd4',
    padding: 12,
  },
  headerCell: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    padding: 12,
    backgroundColor: '#fff',
  },
  cell: {
    flex: 1,
    fontSize: 12,
    color: '#4a5568',
    textAlign: 'center',
  },
  flex2: {
    flex: 2,
  },
  linkCell: {
    justifyContent: 'center',
  },
  link: {
    color: '#3182ce',
    textDecorationLine: 'underline',
  },
  bottomSection: {
    margin: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bottomText: {
    fontSize: 14,
    color: '#2d3748',
    fontWeight: '600',
    marginVertical: 5,
  },
});

export default UsefulLinksScreen;