import React, { useState, JSX } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  MaterialIcons,
  FontAwesome5,
  Ionicons,
  Feather,
  FontAwesome,
  Entypo,
  MaterialCommunityIcons,
  AntDesign,
} from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNavigate: (routeName: string) => void;
}

interface NavigationItem {
  id: string;
  label: string;
  route?: string;
  icon?: JSX.Element;
  submenu?: SubmenuItem[];
}

interface SubmenuItem {
  id: string;
  label: string;
  route?: string;
  icon?: JSX.Element;
  submenu?: NestedSubmenuItem[];
}

interface NestedSubmenuItem {
  id: string;
  label: string;
  route?: string;
  icon?: JSX.Element;
}

type IconProps = {
  color: string;
};

const Header = ({ activeTab, setActiveTab, onNavigate }: HeaderProps) => {
  const [firstLevelMenu, setFirstLevelMenu] = useState<NavigationItem | null>(null);
  const [secondLevelMenu, setSecondLevelMenu] = useState<SubmenuItem | null>(null);

  const navigationItems: NavigationItem[] = [
    {
      id: 'HOME',
      label: 'HOME',
      route: '/',
      icon: <MaterialIcons name="home" size={24} color="#333" />
    },
    {
      id: 'ABOUT_US',
      label: 'ABOUT US',
      icon: <Ionicons name="information-circle-outline" size={24} color="#333" />,
      submenu: [
        {
          id: 'about-library',
          label: 'Dr. Rizvi Digital Library',
          route: '/ourlibrary/page',
          icon: <MaterialIcons name="library-books" size={20} color="#333" />
        },
        {
          id: 'using-library',
          label: 'Using The Library',
          route: '/usinglibrary/page',
          icon: <FontAwesome5 name="book-reader" size={20} color="#333" />
        },
        {
          id: 'facilities',
          label: 'Facilities & Services',
          route: '/facilities/page',
          icon: <MaterialIcons name="business-center" size={20} color="#333" />
        },
        {
          id: 'president-message',
          label: "President's Message",
          route: '/president/page',
          icon: <MaterialCommunityIcons name="message-text-outline" size={20} color="#333" />
        },
        {
          id: 'director-message',
          label: "Director's Message",
          route: '/director/page',
          icon: <MaterialCommunityIcons name="message-text-outline" size={20} color="#333" />
        },
        {
          id: 'staff',
          label: 'Staff',
          route: '/staff/page',
          icon: <FontAwesome5 name="users" size={20} color="#333" />
        },
        {
          id: 'notices',
          label: 'Notices',
          route: '/notices/page',
          icon: <MaterialIcons name="notifications" size={20} color="#333" />
        },
        {
          id: 'contact',
          label: 'Contact Us',
          route: '/contactus/page',
          icon: <Feather name="phone" size={20} color="#333" />
        },
      ],
    },
    {
      id: 'RESOURCES',
      label: 'RESOURCES',
      icon: <MaterialCommunityIcons name="bookshelf" size={24} color="#333" />,
      submenu: [
        {
          id: 'e-resources',
          label: 'E-Resources',
          icon: <MaterialIcons name="computer" size={20} color="#333" />,
          submenu: [
            {
              id: 'nlist',
              label: 'NLIST',
              route: 'https://nlist.inflibnet.ac.in/',
              icon: <MaterialIcons name="list-alt" size={18} color="#333" />
            },
            {
              id: 'ndl',
              label: 'NDL',
              route: 'https://ndl.iitkgp.ac.in/',
              icon: <MaterialIcons name="library-books" size={18} color="#333" />
            },
            {
              id: 'delnet',
              label: 'DELNET',
              route: 'https://www.delnet.in/',
              icon: <Entypo name="network" size={18} color="#333" />
            },
            {
              id: 'international-journal',
              label: 'International Journal',
              route: 'https://internationaljournalofresearch.co.in/journal-issues',
              icon: <MaterialIcons name="import-contacts" size={18} color="#333" />
            },
            {
              id: 'american-library',
              label: 'American Library',
              route: 'https://americanspacesindia.on.worldcat.org/discovery',
              icon: <FontAwesome5 name="university" size={18} color="#333" />
            },
            {
              id: 'ig-library',
              label: 'IG Library',
              route: 'https://portal.igpublish.com/',
              icon: <MaterialIcons name="book" size={18} color="#333" />
            },
            {
              id: 'useful-links',
              label: 'Useful Links',
              route: '/userfulllinks/page',
              icon: <Feather name="link" size={18} color="#333" />
            },
          ]
        },
        {
          id: 'services',
          label: 'Services',
          icon: <MaterialIcons name="build" size={20} color="#333" />,
          submenu: [
            {
              id: 'question-papers',
              label: 'Question Papers',
              route: '/questionpaper/page',
              icon: <MaterialIcons name="assignment" size={18} color="#333" />
            },
            {
              id: 'newspaper-articles',
              label: 'Newspaper Articles',
              route: '/newspaper/page',
              icon: <MaterialIcons name="article" size={18} color="#333" />
            },
            {
              id: 'latest-books',
              label: 'Latest Books',
              route: '/latestbook/page',
              icon: <MaterialIcons name="auto-stories" size={18} color="#333" />
            },
            {
              id: 'careers-employment',
              label: 'Careers & Jobs',
              route: '/career/page',
              icon: <MaterialIcons name="work" size={18} color="#333" />
            },
          ]
        },
        {
          id: 'online-teaching',
          label: 'Online Teaching',
          route: '/onlineteaching/page',
          icon: <MaterialIcons name="school" size={20} color="#333" />
        },
        {
          id: 'book-review',
          label: 'Book Review',
          route: '/bookreview/page',
          icon: <FontAwesome name="star" size={20} color="#333" />
        },
      ],
    },
    {
      id: 'WEB_OPAC',
      label: 'WEB OPAC',
      route: 'http://49.248.73.38/w27/',
      icon: <AntDesign name="search" size={24} color="#333" />
    },
    {
      id: 'E_CONTENT',
      label: 'E-CONTENT',
      route: 'econtent/page',
      icon: <MaterialIcons name="description" size={24} color="#333" />
    },
    {
      id: 'SWAYAM',
      label: 'SWAYAM',
      icon: <MaterialIcons name="school" size={24} color="#333" />,
      submenu: [
        {
          id: 'swayam-nptel',
          label: 'Swayam - NPTEL',
          route: 'https://www.rizvicollege.edu.in/swayam.html',
          icon: <MaterialIcons name="menu-book" size={20} color="#333" />
        },
        {
          id: 'registration',
          label: 'Registration',
          route: 'https://www.librarydrdl.com/pdf/SWAYAM%20REGISTRATION%20PROCEDURE.pdf',
          icon: <MaterialIcons name="how-to-reg" size={20} color="#333" />
        },
      ],
    },
    {
      id: 'GALLERY',
      label: 'GALLERY',
      icon: <MaterialIcons name="photo-library" size={24} color="#333" />,
      submenu: [
        {
          id: 'events',
          label: 'Events',
          route: '/galleryevent/page',
          icon: <MaterialIcons name="event" size={20} color="#333" />
        },
        {
          id: 'photos',
          label: 'Photos',
          route: '/galleryphoto/page',
          icon: <MaterialIcons name="photo" size={20} color="#333" />
        },
      ],
    },
    {
      id: 'RESOURCE_CENTER',
      label: 'RESOURCE CENTER',
      route: 'https://www.librarydrdl.com/pdf/Special.pdf',
      icon: <MaterialIcons name="folder-special" size={24} color="#333" />
    },
  ];

  const handleMainCategoryPress = (item: NavigationItem) => {
    if (item.submenu) {
      // Toggle first level menu
      if (firstLevelMenu?.id === item.id) {
        setFirstLevelMenu(null);
        setSecondLevelMenu(null);
      } else {
        setFirstLevelMenu(item);
        setSecondLevelMenu(null);
      }
    } else {
      setActiveTab(item.id);
      if (onNavigate) {
        onNavigate(item.route || '');
      }
      setFirstLevelMenu(null);
      setSecondLevelMenu(null);
    }
  };

  const handleFirstLevelItemPress = (parentId: string, subItem: SubmenuItem) => {
    if (subItem.submenu) {
      // Toggle second level menu
      if (secondLevelMenu?.id === subItem.id) {
        setSecondLevelMenu(null);
      } else {
        setSecondLevelMenu(subItem);
      }
    } else {
      setActiveTab(`${parentId}_${subItem.id}`);
      if (onNavigate) {
        onNavigate(subItem.route || '');
      }
      setFirstLevelMenu(null);
      setSecondLevelMenu(null);
    }
  };

  const handleSecondLevelItemPress = (
    parentId: string,
    subParentId: string,
    nestedItem: NestedSubmenuItem
  ) => {
    setActiveTab(`${parentId}_${subParentId}_${nestedItem.id}`);
    if (onNavigate) {
      onNavigate(nestedItem.route || '');
    }
    setFirstLevelMenu(null);
    setSecondLevelMenu(null);
  };

  // Helper function to clone icon with new color
  const cloneIconWithColor = (icon: JSX.Element, color: string): JSX.Element => {
    return React.cloneElement(icon, { color });
  };

  return (
    <>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {/* LEFT LOGO */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/images/rizvi-collegelogo.png')}
              style={styles.logo}
              resizeMode="contain"
              onError={(error) => console.log('Logo load error:', error.nativeEvent.error)}
            />
          </View>

          <View style={styles.titleContainer}>
            <Text style={styles.headerTitle}>Dr. Rizvi Digital Library
              & Resource Centre for Specially Abled
            </Text>
          </View>

          {/* RIGHT LOGO */}
          <View style={styles.rightLogoContainer}>
            <Image
              source={require('../../assets/images/rizvi-educational-society-logo.png')}
              style={styles.rightLogo}
              resizeMode="contain"
              onError={(error) => console.log('Logo load error:', error.nativeEvent.error)}
            />
          </View>
        </View>

        {/* Main Navigation Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.navigationScroll}
          contentContainerStyle={styles.navigationContent}
        >
          {navigationItems.map((item) => {
            const isActive = activeTab === item.id || firstLevelMenu?.id === item.id;
            const iconColor = isActive ? '#00bcd4' : '#333';

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.categoryCard,
                  isActive && styles.activeCategoryCard,
                ]}
                onPress={() => handleMainCategoryPress(item)}
                activeOpacity={0.7}
              >
                <View style={styles.categoryIconContainer}>
                  {item.icon && cloneIconWithColor(item.icon, iconColor)}
                  {item.submenu && (
                    <View style={styles.dropdownIndicator}>
                      <Text style={styles.dropdownIcon}>▼</Text>
                    </View>
                  )}
                </View>
                <Text
                  style={[
                    styles.categoryLabel,
                    isActive && styles.activeCategoryLabel,
                  ]}
                  numberOfLines={2}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* First Level Menu - Below Navbar */}
      {firstLevelMenu && (
        <View style={styles.subMenuBar}>
          <View style={styles.subMenuHeader}>
            <Text style={styles.subMenuTitle}>{firstLevelMenu.label}</Text>
            <TouchableOpacity
              onPress={() => {
                setFirstLevelMenu(null);
                setSecondLevelMenu(null);
              }}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.subMenuContent}
          >
            {firstLevelMenu.submenu?.map((subItem, index) => {
              const isActive = activeTab === `${firstLevelMenu.id}_${subItem.id}` || secondLevelMenu?.id === subItem.id;
              const iconColor = isActive ? '#00bcd4' : '#333';

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.subMenuItem,
                    isActive && styles.activeSubMenuItem,
                  ]}
                  onPress={() => handleFirstLevelItemPress(firstLevelMenu.id, subItem)}
                  activeOpacity={0.7}
                >
                  <View style={styles.subMenuIconContainer}>
                    {subItem.icon && cloneIconWithColor(subItem.icon, iconColor)}
                    {subItem.submenu && (
                      <View style={styles.nestedIndicator}>
                        <Text style={styles.nestedIndicatorIcon}>▼</Text>
                      </View>
                    )}
                  </View>
                  <Text
                    style={[
                      styles.subMenuLabel,
                      isActive && styles.activeSubMenuLabel,
                    ]}
                    numberOfLines={2}
                  >
                    {subItem.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* Second Level Menu - Below First Level Menu */}
      {secondLevelMenu && firstLevelMenu && (
        <View style={styles.nestedMenuBar}>
          <View style={styles.nestedMenuHeader}>
            <Text style={styles.nestedMenuTitle}>{secondLevelMenu.label}</Text>
            <TouchableOpacity
              onPress={() => setSecondLevelMenu(null)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.nestedMenuContent}
          >
            {secondLevelMenu.submenu?.map((nestedItem, index) => {
              const isActive = activeTab === `${firstLevelMenu.id}_${secondLevelMenu.id}_${nestedItem.id}`;
              const iconColor = isActive ? '#00838f' : '#333';

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.nestedMenuItem,
                    isActive && styles.activeNestedMenuItem,
                  ]}
                  onPress={() =>
                    handleSecondLevelItemPress(
                      firstLevelMenu.id,
                      secondLevelMenu.id,
                      nestedItem
                    )
                  }
                  activeOpacity={0.7}
                >
                  <View style={styles.nestedMenuIconContainer}>
                    {nestedItem.icon && cloneIconWithColor(nestedItem.icon, iconColor)}
                  </View>
                  <Text
                    style={[
                      styles.nestedMenuLabel,
                      isActive && styles.activeNestedMenuLabel,
                    ]}
                    numberOfLines={2}
                  >
                    {nestedItem.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#fff',
    paddingTop: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
  },
  logo: {
    width: 60,
    height: 60,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 15,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#00bcd4',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 17,
    color: '#00bcd4',
    textAlign: 'center',
    marginTop: 2,
    fontWeight: '700',
  },
  navigationScroll: {
    borderTopWidth: 1,
    borderTopColor: '#e8e8e8',
    backgroundColor: '#f8f9fa',
  },
  navigationContent: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    gap: 10,
  },
  categoryCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginHorizontal: 5,
    minWidth: 100,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeCategoryCard: {
    borderColor: '#00bcd4',
    backgroundColor: '#e0f7fa',
  },
  categoryIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  dropdownIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#00bcd4',
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdownIcon: {
    fontSize: 8,
    color: '#fff',
    fontWeight: 'bold',
  },
  categoryLabel: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  activeCategoryLabel: {
    color: '#00bcd4',
    fontWeight: '700',
  },
  // First Level Menu Bar
  subMenuBar: {
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#00bcd4',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  subMenuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#e0f7fa',
    borderBottomWidth: 1,
    borderBottomColor: '#00bcd4',
  },
  subMenuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00bcd4',
  },
  closeButton: {
    padding: 5,
  },
  closeButtonText: {
    fontSize: 20,
    color: '#666',
    fontWeight: '300',
  },
  subMenuContent: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    gap: 10,
  },
  subMenuItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 5,
    minWidth: 90,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeSubMenuItem: {
    borderColor: '#00bcd4',
    backgroundColor: '#b2ebf2',
  },
  subMenuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    position: 'relative',
  },
  nestedIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#00bcd4',
    borderRadius: 8,
    width: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nestedIndicatorIcon: {
    fontSize: 7,
    color: '#fff',
    fontWeight: 'bold',
  },
  subMenuLabel: {
    fontSize: 11,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  activeSubMenuLabel: {
    color: '#00bcd4',
    fontWeight: '700',
  },
  // Second Level Menu Bar (Nested)
  nestedMenuBar: {
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#4dd0e1',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
  },
  nestedMenuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#b2ebf2',
    borderBottomWidth: 1,
    borderBottomColor: '#4dd0e1',
  },
  nestedMenuTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00838f',
  },
  nestedMenuContent: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    gap: 8,
  },
  nestedMenuItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginHorizontal: 4,
    minWidth: 80,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeNestedMenuItem: {
    borderColor: '#00838f',
    backgroundColor: '#e0f2f1',
  },
  nestedMenuIconContainer: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  nestedMenuLabel: {
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  activeNestedMenuLabel: {
    color: '#00838f',
    fontWeight: '700',
  },
  rightLogoContainer: {
  width: 70,
  height: 60,
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden', // ✅ keeps it inside frame
},

rightLogo: {
  width: 100,
  height: 100,
  marginRight: 20,
},
});

export default Header;