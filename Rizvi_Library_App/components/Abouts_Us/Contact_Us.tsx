import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCall = () => {
    Linking.openURL('tel:02226497448');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:rizvilibrary@sndt.mail.com');
  };

  const handleLocation = () => {
    const address = 'Rizvi Educational Complex, Off Carter Road, Bandra West, Mumbai 400050, Maharashtra';
    const url = `https://maps.google.com/?q=${encodeURIComponent(address)}`;
    Linking.openURL(url);
  };

  const handleSendMessage = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    Alert.alert('Success', 'Message sent successfully!');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CONTACT US</Text>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Text style={styles.breadcrumbText}>Homepage</Text>
        <Text style={styles.breadcrumbSeparator}> › </Text>
        <Text style={[styles.breadcrumbText, styles.breadcrumbActive]}>Contact Us</Text>
      </View>

      {/* Get In Touch Section */}
      <View style={styles.getInTouch}>
        <View style={styles.iconContainer}>
          <Ionicons name="mail-outline" size={24} color="#00bcd4" />
        </View>
        <Text style={styles.getInTouchText}>GET IN TOUCH</Text>
      </View>

      {/* Contact Info Cards */}
      <View style={styles.contactCards}>
        <TouchableOpacity style={styles.card} onPress={handleCall}>
          <View style={styles.cardIconContainer}>
            <Ionicons name="call-outline" size={32} color="#00bcd4" />
          </View>
          <Text style={styles.cardTitle}>CALL US AT</Text>
          <Text style={styles.cardContent}>022 2649 7448</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={handleEmail}>
          <View style={styles.cardIconContainer}>
            <Ionicons name="location-outline" size={32} color="#00bcd4" />
          </View>
          <Text style={styles.cardTitle}>MAIL US AT</Text>
          <Text style={styles.cardContent}>rizvilibrary@sndt.mail.com</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={handleLocation}>
          <View style={styles.cardIconContainer}>
            <Ionicons name="mail-outline" size={32} color="#00bcd4" />
          </View>
          <Text style={styles.cardTitle}>FIND US AT</Text>
          <Text style={styles.cardContent}>
            Rizvi Educational Complex, Off{'\n'}
            Carter Road, Bandra (West),{'\n'}
            Mumbai 400050 Maharashtra.
          </Text>
        </TouchableOpacity>
      </View>

      {/* Contact Form */}
      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>
          FEEL FREE TO <Text style={styles.formTitleHighlight}>CONTACT US</Text>
        </Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={name}
            onChangeText={setName}
            placeholderTextColor="#999"
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#999"
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Message"
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
            <Text style={styles.sendButtonText}>Send Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Map Section */}
      <TouchableOpacity style={styles.mapContainer} onPress={handleLocation}>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={48} color="#00bcd4" />
          <Text style={styles.mapText}>Tap to open location in Maps</Text>
          <Text style={styles.mapAddress}>
            Rizvi Educational Complex, Off Carter Road{'\n'}
            Bandra West, Mumbai 400050, Maharashtra
          </Text>
        </View>
      </TouchableOpacity>

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#424242',
    paddingVertical: 40,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  breadcrumb: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: '#f5f5f5',
  },
  breadcrumbText: {
    fontSize: 14,
    color: '#666',
  },
  breadcrumbSeparator: {
    fontSize: 14,
    color: '#00bcd4',
  },
  breadcrumbActive: {
    color: '#00bcd4',
  },
  getInTouch: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
  },
  iconContainer: {
    marginRight: 10,
  },
  getInTouchText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    letterSpacing: 1,
  },
  contactCards: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 25,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardIconContainer: {
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
    letterSpacing: 1,
  },
  cardContent: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 25,
  },
  formTitleHighlight: {
    color: '#00bcd4',
  },
  form: {
    width: '100%',
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 4,
    padding: 15,
    fontSize: 14,
    marginBottom: 15,
    color: '#333',
  },
  textArea: {
    height: 120,
    paddingTop: 15,
  },
  sendButton: {
    backgroundColor: '#00bcd4',
    borderRadius: 4,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  mapContainer: {
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  mapPlaceholder: {
    backgroundColor: '#e3f2fd',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mapText: {
    fontSize: 16,
    color: '#00bcd4',
    marginTop: 15,
    fontWeight: '600',
  },
  mapAddress: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 18,
  },
  bottomSpace: {
    height: 30,
  },
});