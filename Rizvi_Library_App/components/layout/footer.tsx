import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const Footer = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerTitle}>
        Dr. Rizvi Digital Library and Resource Centre for Specially Abled
      </Text>
      {/* <Text style={styles.footerCopyright}>© 2021-22, All Right Reserved</Text> */}
      
      <View style={styles.socialIcons}>
        <TouchableOpacity style={styles.socialIcon} activeOpacity={0.7}>
          <Text style={styles.socialIconText}>f</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon} activeOpacity={0.7}>
          <Text style={styles.socialIconText}>in</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon} activeOpacity={0.7}>
          <Text style={styles.socialIconText}>t</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon} activeOpacity={0.7}>
          <Text style={styles.socialIconText}>p</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon} activeOpacity={0.7}>
          <Text style={styles.socialIconText}>G+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#333',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerTitle: {
    color: '#00bcd4',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  footerCopyright: {
    color: '#999',
    fontSize: 12,
    marginBottom: 20,
    textAlign: 'center',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialIcon: {
    backgroundColor: '#555',
    width: 35,
    height: 35,
    borderRadius: 17.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  socialIconText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default Footer;