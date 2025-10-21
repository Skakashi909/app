import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function ContactScreen() {
  const contactInfo = [
    {
      icon: 'location',
      color: '#dc2626',
      title: 'العنوان',
      titleEn: 'Address',
      value: 'مرج الحمام، عمان، الأردن',
      valueEn: 'Marj Al-Hamam, Amman, Jordan',
      action: null,
    },
    {
      icon: 'call',
      color: '#16a34a',
      title: 'الهاتف',
      titleEn: 'Phone',
      value: '+962 6 123 4567',
      valueEn: 'Call us',
      action: () => handleCall('+96261234567'),
    },
    {
      icon: 'mail',
      color: '#2563eb',
      title: 'البريد الإلكتروني',
      titleEn: 'Email',
      value: 'info@marjalhamam-school.edu.jo',
      valueEn: 'Send email',
      action: () => handleEmail('info@marjalhamam-school.edu.jo'),
    },
  ];

  const socialMedia = [
    {
      icon: 'logo-facebook',
      color: '#1877f2',
      title: 'Facebook',
      url: 'https://www.facebook.com/people/%D9%85%D8%AF%D8%B1%D8%B3%D8%A9-%D9%85%D8%B1%D8%AC-%D8%A7%D9%84%D8%AD%D9%85%D8%A7%D9%85-%D8%A7%D9%84%D9%85%D9%87%D9%86%D9%8A%D8%A9-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%88%D9%8A%D8%A9-%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84%D8%A9/61555886417903/',
    },
    {
      icon: 'logo-instagram',
      color: '#e4405f',
      title: 'Instagram',
      url: null,
    },
    {
      icon: 'logo-whatsapp',
      color: '#25d366',
      title: 'WhatsApp',
      url: null,
    },
  ];

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`).catch(() => {
      Alert.alert('خطأ', 'لا يمكن إجراء المكالمة');
    });
  };

  const handleEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`).catch(() => {
      Alert.alert('خطأ', 'لا يمكن فتح تطبيق البريد');
    });
  };

  const handleSocialMedia = (url: string | null, title: string) => {
    if (url) {
      Linking.openURL(url).catch(() => {
        Alert.alert('خطأ', 'لا يمكن فتح الرابط');
      });
    } else {
      Alert.alert(
        title,
        'الحساب قيد الإنشاء. يرجى المتابعة لاحقاً.\n\nAccount coming soon. Please check back later.',
        [{ text: 'حسناً', style: 'default' }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="call" size={50} color="#2c5f2d" />
          <Text style={styles.headerTitle}>اتصل بنا</Text>
          <Text style={styles.headerSubtitle}>Contact Us</Text>
          <Text style={styles.headerDescription}>
            نحن هنا للإجابة على استفساراتكم وخدمتكم
          </Text>
          <Text style={styles.headerDescriptionEn}>
            We're here to answer your questions and serve you
          </Text>
        </View>

        {/* Contact Information */}
        {contactInfo.map((info, index) => (
          <TouchableOpacity
            key={index}
            style={styles.contactCard}
            onPress={info.action || undefined}
            disabled={!info.action}
            activeOpacity={info.action ? 0.7 : 1}>
            <View style={[styles.contactIcon, { backgroundColor: info.color }]}>
              <Ionicons name={info.icon as any} size={30} color="#fff" />
            </View>
            <View style={styles.contactContent}>
              <Text style={styles.contactTitle}>{info.title}</Text>
              <Text style={styles.contactTitleEn}>{info.titleEn}</Text>
              <Text style={styles.contactValue}>{info.value}</Text>
              {info.action && (
                <Text style={styles.contactAction}>{info.valueEn}</Text>
              )}
            </View>
            {info.action && (
              <Ionicons name="chevron-back" size={24} color="#999" />
            )}
          </TouchableOpacity>
        ))}

        {/* Social Media */}
        <View style={styles.socialSection}>
          <Text style={styles.socialTitle}>تواصل معنا</Text>
          <Text style={styles.socialSubtitle}>Connect With Us</Text>
          <View style={styles.socialContainer}>
            {socialMedia.map((social, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.socialButton, { backgroundColor: social.color }]}
                onPress={() => handleSocialMedia(social.url, social.title)}
                activeOpacity={0.8}>
                <Ionicons name={social.icon as any} size={30} color="#fff" />
                <Text style={styles.socialText}>{social.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Working Hours */}
        <View style={styles.hoursCard}>
          <Ionicons name="time" size={30} color="#2c5f2d" />
          <Text style={styles.hoursTitle}>ساعات العمل</Text>
          <Text style={styles.hoursTitleEn}>Working Hours</Text>
          <View style={styles.hoursDivider} />
          <Text style={styles.hoursText}>الأحد - الخميس: 7:30 ص - 2:30 م</Text>
          <Text style={styles.hoursTextEn}>Sunday - Thursday: 7:30 AM - 2:30 PM</Text>
        </View>

        {/* Map Note */}
        <View style={styles.mapNote}>
          <Ionicons name="map" size={24} color="#2c5f2d" />
          <Text style={styles.mapText}>
            يمكنك زيارتنا في مبنى المدرسة في منطقة مرج الحمام
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  headerDescription: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginTop: 12,
  },
  headerDescriptionEn: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  contactCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
  contactContent: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
  },
  contactTitleEn: {
    fontSize: 12,
    color: '#666',
    textAlign: 'left',
    marginTop: 2,
  },
  contactValue: {
    fontSize: 16,
    color: '#555',
    marginTop: 6,
    textAlign: 'right',
  },
  contactAction: {
    fontSize: 12,
    color: '#2c5f2d',
    textAlign: 'left',
    marginTop: 4,
  },
  socialSection: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  socialTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c5f2d',
    textAlign: 'center',
  },
  socialSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  socialButton: {
    width: 100,
    height: 100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  socialText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
  hoursCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hoursTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginTop: 12,
  },
  hoursTitleEn: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  hoursDivider: {
    width: 50,
    height: 2,
    backgroundColor: '#d4af37',
    marginVertical: 12,
  },
  hoursText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  hoursTextEn: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  mapNote: {
    backgroundColor: '#e8f5e9',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2c5f2d',
  },
  mapText: {
    flex: 1,
    fontSize: 14,
    color: '#2c5f2d',
    marginRight: 12,
    textAlign: 'right',
    lineHeight: 22,
  },
});