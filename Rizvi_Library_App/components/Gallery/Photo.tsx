import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  SafeAreaView,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Photo {
  id: number;
  title: string;
  image: string;
  date: string;
  location: string;
  speaker?: string;
}
type PhotoCategory = {
  id: string;
  title: string;
  photos: Photo[];
};
type ExpandedSections = {
    [key: string]: boolean;
  };

const Photos = () => {
  const { width: windowWidth } = useWindowDimensions();
  const [selectedImage, setSelectedImage] = useState<Photo | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedSections, setExpandedSections] = useState<ExpandedSections>({
    inauguration: true,
    events: false,
    workshops: false,
  });

  // Grouped photos data based on your image
  const photoCategories :PhotoCategory[] = [
    {
      id: 'inauguration',
      title: 'Inauguration Ceremony of Dr. Rizvi Digital Library',
      photos: [
        {
          id: 1,
          title: 'Inauguration Ceremony',
          image: 'https://via.placeholder.com/300x200/3498db/ffffff?text=Inauguration+1',
          date: 'Wednesday, 15/10/2025 02:45 PM GMT +05:30',
          location: 'Rizvi Educational Complex, Off Carter Rd, Bandra West, Mumbai'
        },
        {
          id: 2,
          title: 'Library Opening',
          image: 'https://via.placeholder.com/300x200/3498db/ffffff?text=Inauguration+2',
          date: 'Wednesday, 15/10/2025 10:26 AM GMT +05:30',
          location: 'Rizvi Educational Complex, Mumbai'
        },
        {
          id: 3,
          title: 'Ceremony Event',
          image: 'https://via.placeholder.com/300x200/3498db/ffffff?text=Inauguration+3',
          date: 'Wednesday, 15/10/2025 07:17 AM GMT +05:30',
          location: 'Rizvi Complex, Bandra West'
        },
      ]
    },
    {
      id: 'events',
      title: 'College Events & Activities',
      photos: [
        {
          id: 4,
          title: 'National Librarians Day',
          image: 'https://via.placeholder.com/300x200/2ecc71/ffffff?text=Librarians+Day',
          date: 'Tuesday, 12th August 2025',
          location: 'Rizvi College'
        },
        {
          id: 5,
          title: 'Library Appreciation Day',
          image: 'https://via.placeholder.com/300x200/2ecc71/ffffff?text=Appreciation+Day',
          date: 'Recent Event',
          location: 'Rizvi College'
        },
        {
          id: 6,
          title: 'READ-REFLECT-REVIEW',
          image: 'https://via.placeholder.com/300x200/2ecc71/ffffff?text=Read+Reflect',
          date: 'Tuesday, 12th August 2025',
          location: 'Seminar Room'
        },
      ]
    },
    {
      id: 'workshops',
      title: 'Workshops & Seminars',
      photos: [
        {
          id: 7,
          title: 'SWAYAM Online Courses Seminar',
          image: 'https://via.placeholder.com/300x200/e74c3c/ffffff?text=SWAYAM',
          date: '28 July 2025 at 11:00 AM',
          location: 'Rizvi College',
          speaker: 'Speaker: Aved Pathan'
        },
        {
          id: 8,
          title: 'Community Talking Platform',
          image: 'https://via.placeholder.com/300x200/e74c3c/ffffff?text=Community+Talk',
          date: 'February 25',
          location: 'Auditorium'
        },
        {
          id: 9,
          title: 'Kitaab Been Inauguration',
          image: 'https://via.placeholder.com/300x200/e74c3c/ffffff?text=Kitaab+Been',
          date: 'Recent Event',
          location: 'Rizvi College'
        },
      ]
    }
  ];

  
  const toggleSection = (sectionId: string): void => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleImagePress = (photo :Photo) => {
    setSelectedImage(photo);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  // Calculate responsive columns
  const getColumns = () => {
    if (windowWidth < 375) return 2;
    if (windowWidth > 768) return 4;
    return 3;
  };

  const columns = getColumns();
  const itemWidth = (windowWidth - 40) / columns;

  const renderPhotoItem = (photo :Photo) => (
    <TouchableOpacity
      key={photo.id}
      style={[styles.photoItem, { width: itemWidth }]}
      onPress={() => handleImagePress(photo)}
      activeOpacity={0.8}
    >
      <View style={styles.photoContainer}>
        <Image
          source={{ uri: photo.image }}
          style={styles.photoImage}
          resizeMode="cover"
        />
        <View style={styles.photoOverlay}>
          <Text style={styles.photoTitle} numberOfLines={2}>
            {photo.title}
          </Text>
        </View>
      </View>
      <View style={styles.photoInfo}>
        <Text style={styles.photoDate} numberOfLines={1}>
          {photo.date}
        </Text>
        <Text style={styles.photoLocation} numberOfLines={1}>
          {photo.location}
        </Text>
        {photo.speaker && (
          <Text style={styles.photoSpeaker} numberOfLines={1}>
            {photo.speaker}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderSection = (category: PhotoCategory) => {
    const isExpanded = expandedSections[category.id];
    
    return (
      <View key={category.id} style={styles.section}>
        <TouchableOpacity
          style={styles.sectionHeader}
          onPress={() => toggleSection(category.id)}
          activeOpacity={0.7}
        >
          <Text style={styles.sectionTitle}>{category.title}</Text>
          <Ionicons
            name={isExpanded ? "chevron-up" : "chevron-down"}
            size={20}
            color="#3498db"
          />
        </TouchableOpacity>
        
        {isExpanded && (
          <Animated.View style={styles.sectionContent}>
            <View style={styles.photosGrid}>
              {category.photos.map((photo: Photo) => renderPhotoItem(photo))}
            </View>
          </Animated.View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PHOTOS</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Breadcrumb */}
        <View style={styles.breadcrumb}>
          <Text style={styles.breadcrumbText}>Homepage</Text>
          <Text style={styles.breadcrumbSeparator}> / </Text>
          <Text style={styles.breadcrumbActive}>Photos</Text>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {photoCategories.map(category => renderSection(category))}
        </View>
      </ScrollView>

      {/* Image Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity 
            style={styles.modalBackground} 
            onPress={closeModal}
            activeOpacity={1}
          >
            <View style={styles.modalContent}>
              {selectedImage && (
                <>
                  <Image
                    source={{ uri: selectedImage.image }}
                    style={styles.modalImage}
                    resizeMode="contain"
                  />
                  <View style={styles.modalInfo}>
                    <Text style={styles.modalTitle}>{selectedImage.title}</Text>
                    <Text style={styles.modalDate}>{selectedImage.date}</Text>
                    <Text style={styles.modalLocation}>{selectedImage.location}</Text>
                    {selectedImage.speaker && (
                      <Text style={styles.modalSpeaker}>{selectedImage.speaker}</Text>
                    )}
                  </View>
                </>
              )}
              <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2c3e50',
    paddingVertical: 20,
    paddingHorizontal: 15,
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
    letterSpacing: 1.5,
  },
  scrollView: {
    flex: 1,
  },
  breadcrumb: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#34495e',
    alignItems: 'center',
  },
  breadcrumbText: {
    color: '#bdc3c7',
    fontSize: 14,
  },
  breadcrumbSeparator: {
    color: '#bdc3c7',
    fontSize: 14,
    marginHorizontal: 5,
  },
  breadcrumbActive: {
    color: '#3498db',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: 15,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 10,
  },
  sectionContent: {
    padding: 15,
  },
  photosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  photoItem: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginBottom: 15,
  },
  photoContainer: {
    position: 'relative',
  },
  photoImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#ecf0f1',
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(44, 62, 80, 0.8)',
    padding: 8,
  },
  photoTitle: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  photoInfo: {
    padding: 10,
  },
  photoDate: {
    fontSize: 10,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  photoLocation: {
    fontSize: 10,
    color: '#3498db',
    fontWeight: '500',
  },
  photoSpeaker: {
    fontSize: 9,
    color: '#e74c3c',
    fontStyle: 'italic',
    marginTop: 2,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackground: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxWidth: 500,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 10,
  },
  modalImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#000',
  },
  modalInfo: {
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalDate: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
    textAlign: 'center',
  },
  modalLocation: {
    fontSize: 14,
    color: '#3498db',
    marginBottom: 4,
    textAlign: 'center',
    fontWeight: '500',
  },
  modalSpeaker: {
    fontSize: 14,
    color: '#e74c3c',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default Photos;