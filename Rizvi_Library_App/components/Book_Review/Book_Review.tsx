import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ImageSourcePropType } from 'react-native';

interface Book {
  id: number;
  title: string;
  subtitle?: string;
  author?: string;
  edition?: string;
  image: ImageSourcePropType; // Use ImageSourcePropType for require() images
  url: string;
}

const BookReview = () => {
  const { width, height } = useWindowDimensions();
  
  // Responsive calculations
  const isSmallDevice = width < 375;
  const isLargeDevice = width > 414;
  const isTablet = width > 768;
  
  // Calculate columns based on screen size
  const getColumns = () => {
    if (isTablet) return 4;
    if (isSmallDevice) return 2;
    if (isLargeDevice) return 4;
    return 3;
  };
  
  const columns = getColumns();
  
  // Calculate item width with proper spacing
  const itemWidth = (width - (styles.content.paddingHorizontal * 2 + (columns - 1) * styles.bookItem.marginRight)) / columns;
  
  // Responsive font sizes
  const responsiveFontSize = (baseSize :number) => {
    if (isSmallDevice) return baseSize - 1;
    if (isLargeDevice) return baseSize + 1;
    if (isTablet) return baseSize + 2;
    return baseSize;
  };

  // Updated books data with actual book titles
  const booksData :Book[] = [
    {
      id: 1,
      title: 'THE POWER OF YOUR SUBCONSCIOUS MIND',
      author: 'Manjushree Thapa',
      image: require('../../assets/images/THE_POWER.jpg'),
      url: '#',
    },
    {
      id: 2,
      title: '60 SECOND ORGANIZER',
      author: 'Jeff Davidson',
      edition: '2nd Edition',
      image: require('../../assets/images/60_second.jpg'),
      url: '#',
    },
    {
      id: 3,
      title: 'SMALL STEP CAN CHANGE YOUR LIFE',
      subtitle: 'THE KAIZEN WAY',
      author: 'Robert Maurer, Ph.D.',
      image: require('../../assets/images/SMALL_STEP.jpg'),
      url: '#',
    },
    {
      id: 4,
      title: 'INDRA NOOYI',
      subtitle: 'THE BIOGRAPHY',
      author: '',
      image: require('../../assets/images/INDIRA_NOOYI.jpg'),
      url: '#',
    },
    {
      id: 5,
      title: 'ANIMAL FARM',
      author: 'George Orwell',
      image: require('../../assets/images/ANIMAL_FARM.jpg'),
      url: '#',
    },
    {
      id: 6,
      title: 'IKIGAI',
      subtitle: 'The Japanese Secret to a Long and Happy Life',
      author: 'Hector Garcia and Francesc Miralles',
      image: require('../../assets/images/IKIGAI.jpg'),
      url: '#',
    },
    {
      id: 7,
      title: 'THE POWER OF YOUR SUBCONSCIOUS',
      author: '',
      image: require('../../assets/images/THE_POWER.jpg'),
      url: '#',
    },
    // {
    //   id: 8,
    //   title: '21 WAYS TO ACHIEVE LASTING HAPPINESS AND SUCCESS',
    //   author: '',
    //   image: 'https://via.placeholder.com/150x200/FD79A8/ffffff?text=21+Ways',
    //   url: '#',
    // },
    // {
    //   id: 9,
    //   title: 'THE POWER OF SELF-DISCIPLINE',
    //   author: '',
    //   image: 'https://via.placeholder.com/150x200/FDCB6E/333333?text=Self-Discipline',
    //   url: '#',
    // },
    // {
    //   id: 10,
    //   title: 'A BRIEF HISTORY OF HUMANKIND',
    //   author: 'Yuval Noah Harari',
    //   image: 'https://via.placeholder.com/150x200/6C5CE7/ffffff?text=History',
    //   url: '#',
    // },
    // {
    //   id: 11,
    //   title: 'WHO MOVED MY CHEESE?',
    //   subtitle: 'An Amazing Way to Deal With Change',
    //   author: 'Spencer Johnson',
    //   image: 'https://via.placeholder.com/150x200/E17055/ffffff?text=Cheese',
    //   url: '#',
    // },
    // {
    //   id: 12,
    //   title: '21 GREAT WAYS TO STOP PROCRASTINATING',
    //   author: '',
    //   image: 'https://via.placeholder.com/150x200/00B894/ffffff?text=Procrastinating',
    //   url: '#',
    // },
  ];

  const handleBookPress = useCallback((book :Book) => {
    if (book.url && book.url !== '#') {
      Linking.openURL(book.url).catch(err => 
        console.error('Error opening book URL:', err)
      );
    } else {
      console.log(`Clicked on: ${book.title}`);
      // You can add navigation here: navigation.navigate('BookDetail', { bookId: book.id })
    }
  }, []);

  const renderBookItem = useCallback((book :Book) => {
    const dynamicStyles = {
      bookItem: {
        width: itemWidth,
        marginBottom: isSmallDevice ? 12 : 16,
        marginRight: (booksData.indexOf(book) + 1) % columns === 0 ? 0 : styles.bookItem.marginRight,
      },
      bookImageContainer: {
        height: itemWidth * 1.5, // Maintain 2:3 aspect ratio for book covers
      },
      bookTitle: {
        fontSize: responsiveFontSize(isSmallDevice ? 10 : 12),
        lineHeight: responsiveFontSize(isSmallDevice ? 12 : 14),
      },
      bookSubtitle: {
        fontSize: responsiveFontSize(isSmallDevice ? 8 : 10),
        lineHeight: responsiveFontSize(isSmallDevice ? 10 : 12),
      },
      bookAuthor: {
        fontSize: responsiveFontSize(isSmallDevice ? 8 : 10),
        lineHeight: responsiveFontSize(isSmallDevice ? 10 : 12),
      },
      bookEdition: {
        fontSize: responsiveFontSize(isSmallDevice ? 7 : 9),
      },
    };

    return (
      <TouchableOpacity
        key={book.id}
        style={[styles.bookItem, dynamicStyles.bookItem]}
        onPress={() => handleBookPress(book)}
        activeOpacity={0.7}
      >
        <View style={[styles.bookImageContainer, dynamicStyles.bookImageContainer]}>
        <Image
  source={book.image}
  style={styles.bookImage}
  resizeMode="cover"
/>
        </View>
        <View style={styles.bookInfo}>
          <Text style={[styles.bookTitle, dynamicStyles.bookTitle]} numberOfLines={2}>
            {book.title}
          </Text>
          {book.subtitle && (
            <Text style={[styles.bookSubtitle, dynamicStyles.bookSubtitle]} numberOfLines={2}>
              {book.subtitle}
            </Text>
          )}
          {book.author && (
            <Text style={[styles.bookAuthor, dynamicStyles.bookAuthor]} numberOfLines={1}>
              {book.author}
            </Text>
          )}
          {book.edition && (
            <Text style={[styles.bookEdition, dynamicStyles.bookEdition]} numberOfLines={1}>
              {book.edition}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  }, [width, height, columns, itemWidth, handleBookPress]);

  const dynamicHeaderStyles = {
    paddingVertical: isSmallDevice ? 15 : 20,
    paddingHorizontal: isSmallDevice ? 15 : 20,
  };

  const dynamicHeaderTitle = {
    fontSize: isSmallDevice ? 20 : 24,
  };

  const dynamicBreadcrumb = {
    padding: isSmallDevice ? 10 : 15,
  };

  const dynamicBreadcrumbText = {
    fontSize: isSmallDevice ? 10 : 12,
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, dynamicHeaderStyles]}>
        <Text style={[styles.headerTitle, dynamicHeaderTitle]}>BOOK REVIEW</Text>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.breadcrumb, dynamicBreadcrumb]}>
          <Text style={[styles.breadcrumbText, dynamicBreadcrumbText]}>Homepage</Text>
          <Text style={[styles.breadcrumbSeparator, dynamicBreadcrumbText]}> / </Text>
          <Text style={[styles.breadcrumbActive, dynamicBreadcrumbText]}>Book Review</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.booksGrid}>
            {booksData.map((book) => renderBookItem(book))}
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
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerTitle: {
    color: '#ffffff',
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  breadcrumb: {
    flexDirection: 'row',
    backgroundColor: '#34495e',
    alignItems: 'center',
  },
  breadcrumbText: {
    color: '#bdc3c7',
  },
  breadcrumbSeparator: {
    color: '#bdc3c7',
    marginHorizontal: 4,
  },
  breadcrumbActive: {
    color: '#3498db',
    fontWeight: '500',
  },
  content: {
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  booksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  bookItem: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginRight: 10,
  },
  bookImageContainer: {
    backgroundColor: '#f8f9fa',
  },
  bookImage: {
    width: '100%',
    height: '100%',
  },
  bookInfo: {
    padding: 8,
    minHeight: 60, // Ensure consistent height for text content
  },
  bookTitle: {
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 2,
    textAlign: 'center',
  },
  bookSubtitle: {
    color: '#7f8c8d',
    marginBottom: 2,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  bookAuthor: {
    color: '#3498db',
    marginBottom: 2,
    textAlign: 'center',
  },
  bookEdition: {
    color: '#e74c3c',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default BookReview;