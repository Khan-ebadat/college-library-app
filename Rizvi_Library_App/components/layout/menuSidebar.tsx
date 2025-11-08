import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
} from 'react-native';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNavigate: (routeName: string) => void;
}

interface NavigationItem {
  id: string;
  label: string;
  route?: string;
  submenu?: SubmenuItem[];
}
interface SubmenuItem {
  id: string;
  label: string;
  route?: string;
  submenu?: NestedSubmenuItem[];
}
interface NestedSubmenuItem {
  id: string;
  label: string;
  route?: string;
}


const Header = ({ activeTab, setActiveTab, onNavigate } :HeaderProps) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [expandedSubItem, setExpandedSubItem] = useState<string | null>(null);
  
  const navigationItems :NavigationItem[] = [
    { id: 'HOME', label: 'HOME', route: '/' },
    {
      id: 'ABOUT_US',
      label: 'ABOUT US',
      submenu: [
        { id: 'about-library', label: 'Dr. Rizvi Digital Library', route: '/ourlibrary/page' },
        { id: 'using-library', label: 'Using The Library', route: '/usinglibrary/page' },
        { id: 'facilities', label: 'Facilities & Services', route: '/facilities/page' },
        { id: 'president-message', label: "President's Message", route: '/president/page' },
        { id: 'director-message', label: "Director's Message", route: '/director/page' },
        { id: 'staff', label: 'Staff', route: '/staff/page' },
        { id: 'notices', label: 'Notices', route: '/notices/page' },
        { id: 'contact', label: 'Contact Us', route: '/contactus/page' },
      ],
    },
    {
      id: 'RESOURCES',
      label: 'RESOURCES',
      submenu: [
        { 
          id: 'e-resources', 
          label: 'E-Resources',
          submenu: [
            { id: 'nlist', label: 'NLIST', route: 'https://nlist.inflibnet.ac.in/' },
            { id: 'ndl', label: 'NDL', route: 'https://ndl.iitkgp.ac.in/' },
            { id: 'delnet', label: 'DELNET', route: 'https://www.delnet.in/' },
            { id: 'international-journal', label: 'International Journal of Research', route: 'https://internationaljournalofresearch.co.in/journal-issues' },
            { id: 'american-library', label: 'The American Library: Dosti House', route: 'https://americanspacesindia.on.worldcat.org/discovery' },
            { id: 'ig-library', label: 'IG Library', route: 'https://portal.igpublish.com/' },
            { id: 'useful-links', label: 'Useful Links', route: '/userfulllinks/page' },
          ]
        },
        { 
          id: 'services', 
          label: 'Services',
          submenu: [
            { id: 'question-papers', label: 'Question Papers', route: '/questionpaper/page' },
            { id: 'newspaper-articles', label: 'Newspaper Articles', route: '/newspaper/page' },
            { id: 'latest-books', label: 'Latest Books', route: '/latestbook/page' },
            { id: 'careers-employment', label: 'Careers : Employment News', route: '/career/page' },
          ]
        },
        { id: 'online-teaching', label: 'Online Teaching', route: '/onlineteaching/page' },
        { id: 'book-review', label: 'Book Review', route: '/bookreview/page' },
      ],
    },
    { id: 'WEB_OPAC', label: 'WEB OPAC', route: 'http://49.248.73.38/w27/' },
    { id: 'E_CONTENT', label: 'E-CONTENT', route: 'econtent/page' },
    {
      id: 'SWAYAM',
      label: 'SWAYAM',
      submenu: [
        { id: 'swayam-nptel', label: 'Swayam - NPTEL', route: 'https://www.rizvicollege.edu.in/swayam.html' },
        { id: 'registration', label: 'Registration', route: 'https://www.librarydrdl.com/pdf/SWAYAM%20REGISTRATION%20PROCEDURE.pdf' },
      ],
    },
    {
      id: 'GALLERY',
      label: 'GALLERY',
      submenu: [
        { id: 'events', label: 'Events', route: '/galleryevent/page' },
        { id: 'photos', label: 'Photos', route: '/galleryphoto/page' },
      ],
    },
    { id: 'RESOURCE_CENTER', label: 'RESOURCE CENTER', route: 'https://www.librarydrdl.com/pdf/Special.pdf' },
  ];

  interface MenuItemWithSubmenu {
    id: string;
    label: string;
    route?: string;
    submenu?: NavigationItem[];
  }

  const handleMenuItemPress = (item: MenuItemWithSubmenu): void => {
      if (item.submenu) {
        // Toggle submenu expansion
        setExpandedItem(expandedItem === item.id ? null : item.id);
        setExpandedSubItem(null); // Reset nested submenu when toggling parent
      } else {
        // Navigate to the route
        setActiveTab(item.id);
        if (onNavigate) {
          onNavigate(item.route || ''); // Provide a default value if route is undefined
        }
        setMenuVisible(false);
        setExpandedItem(null);
        setExpandedSubItem(null);
      }
  };

  const handleSubmenuItemPress = (parentId: string, subItem: NavigationItem): void => {
    if (subItem.submenu) {
      // Toggle nested submenu
      setExpandedSubItem(expandedSubItem === subItem.id ? null : subItem.id);
    } else {
      // Navigate to the route
      setActiveTab(`${parentId}_${subItem.id}`);
      if (onNavigate) {
        onNavigate(subItem.route || ''); // Provide a default value if route is undefined
      }
      setMenuVisible(false);
      setExpandedItem(null);
      setExpandedSubItem(null);
    }
  };

  const handleNestedSubmenuItemPress = (parentId: string, subParentId: string, nestedItem: NestedSubmenuItem): void => {
    setActiveTab(`${parentId}_${subParentId}_${nestedItem.id}`);
    if (onNavigate) {
      onNavigate(nestedItem.route || ''); // Provide a default value if route is undefined
    }
    setMenuVisible(false);
    setExpandedItem(null);
    setExpandedSubItem(null);
  };

  return (
    <>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {/* LEFT LOGO - Rizvi College Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/images/rizvi-collegelogo.png')}
              style={styles.logo}
              resizeMode="contain"
              onError={(error) => console.log('Logo load error:', error.nativeEvent.error)}
            />
          </View>
          
          <View style={styles.titleContainer}>
            <Text style={styles.headerTitle}>Dr. Rizvi Digital Library</Text>
            <Text style={styles.headerSubtitle}>and Resource Centre for Specially Abled</Text>
          </View>
          
          {/* RIGHT LOGO - Educational Society Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/images/rizvi-educational-society-logo.png')}
              style={styles.logo}
              resizeMode="contain"
              onError={(error) => console.log('Logo load error:', error.nativeEvent.error)}
            />
          </View>
        </View>

        {/* Hamburger Menu Button - Below Logo */}
        <View style={styles.hamburgerRow}>
          <TouchableOpacity
            style={styles.hamburgerButton}
            onPress={() => setMenuVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Hamburger Menu Modal - Slides from Left */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={menuVisible}
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
            style={styles.menuContainer}
          >
            {/* Menu Header */}
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Menu</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setMenuVisible(false)}
                activeOpacity={0.7}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Menu Items */}
            <ScrollView style={styles.menuItems}>
              {navigationItems.map((item, index) => (
                <View key={index}>
                  <TouchableOpacity
                    style={[
                      styles.menuItem,
                      activeTab === item.id && styles.activeMenuItem,
                      item.submenu && expandedItem === item.id && styles.expandedMenuItem,
                    ]}
                    onPress={() => handleMenuItemPress(item)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.menuItemContent}>
                      <Text
                        style={[
                          styles.menuItemText,
                          activeTab === item.id && styles.activeMenuItemText,
                        ]}
                      >
                        {item.label}
                      </Text>
                      {item.submenu && (
                        <Text style={styles.expandIcon}>
                          {expandedItem === item.id ? '▼' : '▶'}
                        </Text>
                      )}
                    </View>
                  </TouchableOpacity>

                  {/* First Level Submenu Items */}
                  {item.submenu && expandedItem === item.id && (
                    <View style={styles.submenuContainer}>
                      {item.submenu.map((subItem, subIndex) => (
                        <View key={subIndex}>
                          <TouchableOpacity
                            style={[
                              styles.submenuItem,
                              activeTab === `${item.id}_${subItem.id}` && styles.activeSubmenuItem,
                              subItem.submenu && expandedSubItem === subItem.id && styles.expandedSubmenuItem,
                            ]}
                            onPress={() => handleSubmenuItemPress(item.id, subItem)}
                            activeOpacity={0.7}
                          >
                            <View style={styles.menuItemContent}>
                              <Text
                                style={[
                                  styles.submenuItemText,
                                  activeTab === `${item.id}_${subItem.id}` && styles.activeSubmenuItemText,
                                ]}
                              >
                                {subItem.label}
                              </Text>
                              {subItem.submenu && (
                                <Text style={styles.expandIcon}>
                                  {expandedSubItem === subItem.id ? '▼' : '▶'}
                                </Text>
                              )}
                            </View>
                          </TouchableOpacity>

                          {/* Second Level Nested Submenu Items */}
                          {subItem.submenu && expandedSubItem === subItem.id && (
                            <View style={styles.nestedSubmenuContainer}>
                              {subItem.submenu.map((nestedItem, nestedIndex) => (
                                <TouchableOpacity
                                  key={nestedIndex}
                                  style={[
                                    styles.nestedSubmenuItem,
                                    activeTab === `${item.id}_${subItem.id}_${nestedItem.id}` && styles.activeNestedSubmenuItem,
                                  ]}
                                  onPress={() => handleNestedSubmenuItemPress(item.id, subItem.id, nestedItem)}
                                  activeOpacity={0.7}
                                >
                                  <Text
                                    style={[
                                      styles.nestedSubmenuItemText,
                                      activeTab === `${item.id}_${subItem.id}_${nestedItem.id}` && styles.activeNestedSubmenuItemText,
                                    ]}
                                  >
                                    {nestedItem.label}
                                  </Text>
                                </TouchableOpacity>
                              ))}
                            </View>
                          )}
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00bcd4',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#00bcd4',
    textAlign: 'center',
    marginTop: 2,
  },
  hamburgerRow: {
    marginTop: 15,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e8e8e8',
  },
  hamburgerButton: {
    width: 40,
    padding: 5,
  },
  hamburgerLine: {
    width: 25,
    height: 3,
    backgroundColor: '#00bcd4',
    marginVertical: 3,
    borderRadius: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
  },
  menuContainer: {
    width: '75%',
    height: '100%',
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#00bcd4',
    backgroundColor: '#f8f9fa',
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00bcd4',
  },
  closeButton: {
    padding: 5,
  },
  closeButtonText: {
    fontSize: 28,
    color: '#666',
    fontWeight: '300',
  },
  menuItems: {
    flex: 1,
  },
  menuItem: {
    paddingVertical: 18,
    paddingHorizontal: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activeMenuItem: {
    backgroundColor: '#e0f7fa',
    borderLeftWidth: 5,
    borderLeftColor: '#00bcd4',
  },
  expandedMenuItem: {
    backgroundColor: '#f0f0f0',
  },
  menuItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  activeMenuItemText: {
    color: '#00bcd4',
    fontWeight: '600',
  },
  expandIcon: {
    fontSize: 12,
    color: '#666',
    marginLeft: 10,
  },
  submenuContainer: {
    backgroundColor: '#f8f9fa',
    borderLeftWidth: 3,
    borderLeftColor: '#00bcd4',
    marginLeft: 15,
  },
  submenuItem: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#e8e8e8',
  },
  activeSubmenuItem: {
    backgroundColor: '#e0f7fa',
  },
  expandedSubmenuItem: {
    backgroundColor: '#e8e8e8',
  },
  submenuItemText: {
    fontSize: 15,
    color: '#555',
    fontWeight: '400',
  },
  activeSubmenuItemText: {
    color: '#00bcd4',
    fontWeight: '600',
  },
  nestedSubmenuContainer: {
    backgroundColor: '#ffffff',
    borderLeftWidth: 3,
    borderLeftColor: '#80deea',
    marginLeft: 30,
  },
  nestedSubmenuItem: {
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activeNestedSubmenuItem: {
    backgroundColor: '#b2ebf2',
  },
  nestedSubmenuItemText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '400',
  },
  activeNestedSubmenuItemText: {
    color: '#00bcd4',
    fontWeight: '600',
  },
});

export default Header;