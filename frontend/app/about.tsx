import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function AboutScreen() {
  const achievements = [
    { icon: 'time-outline', number: '35+', label: 'عاماً من الخبرة', sublabel: 'Years of Experience' },
    { icon: 'school-outline', number: '5000+', label: 'خريج', sublabel: 'Graduates' },
    { icon: 'ribbon-outline', number: '5', label: 'تخصصات معتمدة', sublabel: 'Accredited Specializations' },
    { icon: 'trophy-outline', number: '20+', label: 'جائزة وتكريم', sublabel: 'Awards & Recognitions' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* About Us Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={30} color="#2c5f2d" />
            <Text style={styles.sectionTitle}>من نحن</Text>
          </View>
          <Text style={styles.sectionSubtitle}>About Us</Text>
          <Text style={styles.bodyText}>
            أنشأت مدرسة مرج الحمام المهنية للبنين سنة ١٩٨٧ في عهد المغفور له الملك الحسين بن طلال، وتعتبر من أكبر المدارس المهنية المتميزة في المملكة.
          </Text>
          <Text style={styles.bodyTextEn}>
            Marj Al-Hamam Vocational School for Boys was established in 1987 during the reign of His Majesty the late King Hussein bin Talal. Today, the school is recognized as one of the leading and largest vocational schools across the Kingdom.
          </Text>
          <Text style={styles.bodyText}>
            بالتعاون مع منظمة "بيرسون" العالمية، اعتمدت المدرسة التدريس المتمازج في خمس تخصصات رئيسية.
          </Text>
          <Text style={styles.bodyTextEn}>
            In collaboration with the global education organization Pearson, the school has adopted a blended learning approach across five specialized fields.
          </Text>
        </View>

        {/* Vision Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="eye" size={30} color="#2c5f2d" />
            <Text style={styles.sectionTitle}>الرؤية</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Vision</Text>
          <Text style={styles.bodyText}>
            أن نكون الرواد في تقديم التعليم المهني والتقني المتميز الذي يلبي احتياجات سوق العمل المحلي والعالمي.
          </Text>
          <Text style={styles.bodyTextEn}>
            To be pioneers in providing distinguished vocational and technical education that meets the needs of the local and global labor market.
          </Text>
        </View>

        {/* Mission Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="flag" size={30} color="#2c5f2d" />
            <Text style={styles.sectionTitle}>الرسالة</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Mission</Text>
          <Text style={styles.bodyText}>
            إعداد جيل من التقنيين والمهنيين المؤهلين تأهيلاً عالياً، قادرين على الإبداع والابتكار والمنافسة في سوق العمل.
          </Text>
          <Text style={styles.bodyTextEn}>
            Preparing a generation of highly qualified technicians and professionals capable of creativity, innovation and competition in the labor market.
          </Text>
        </View>

        {/* Achievements Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trophy" size={30} color="#d4af37" />
            <Text style={[styles.sectionTitle, { color: '#d4af37' }]}>إنجازات المدرسة</Text>
          </View>
          <Text style={styles.sectionSubtitle}>School Achievements</Text>
        </View>

        {/* Achievement Cards */}
        <View style={styles.achievementsContainer}>
          {achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementCard}>
              <Ionicons name={achievement.icon as any} size={40} color="#d4af37" />
              <Text style={styles.achievementNumber}>{achievement.number}</Text>
              <Text style={styles.achievementLabel}>{achievement.label}</Text>
              <Text style={styles.achievementSublabel}>{achievement.sublabel}</Text>
            </View>
          ))}
        </View>

        {/* Development Plan Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="rocket" size={30} color="#2c5f2d" />
            <Text style={styles.sectionTitle}>الخطة التطويرية</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Development Plan</Text>
          <Text style={styles.bodyText}>
            تم إنشاء هذا التطبيق بواسطة طلاب الأول ثانوي - إدارة أعمال
          </Text>
          <Text style={styles.bodyTextEn}>
            This app was created by First-Year Business Administration students.
          </Text>
          
          <View style={styles.creditCard}>
            <Text style={styles.creditTitle}>بإدارة المدير الفاضل</Text>
            <Text style={styles.creditSubtitle}>Supervised by the esteemed Principal</Text>
            <Text style={styles.creditName}>محمود درويش</Text>
            <Text style={styles.creditNameEn}>Mahmoud Darwish</Text>
          </View>

          <View style={styles.creditCard}>
            <Text style={styles.creditTitle}>بإدارة الأستاذ</Text>
            <Text style={styles.creditSubtitle}>Guided by Instructor</Text>
            <Text style={styles.creditName}>حمزة المناصير</Text>
            <Text style={styles.creditNameEn}>Hamzeh Al-Manaseer</Text>
          </View>

          <View style={styles.creditCard}>
            <Text style={styles.creditTitle}>تطوير وتنسيق</Text>
            <Text style={styles.creditSubtitle}>App Design and Development</Text>
            <Text style={styles.creditName}>عبد الملك أحمد نعيم</Text>
            <Text style={styles.creditNameEn}>Abdul Malik Ahmad Naeem</Text>
          </View>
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
  section: {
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginRight: 10,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  bodyText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 26,
    textAlign: 'right',
    marginBottom: 12,
  },
  bodyTextEn: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    textAlign: 'left',
    marginBottom: 12,
  },
  achievementsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  achievementCard: {
    width: (width - 48) / 2,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  achievementNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginTop: 10,
  },
  achievementLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginTop: 5,
  },
  achievementSublabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 3,
    textAlign: 'center',
  },
  creditCard: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginTop: 12,
    borderRightWidth: 3,
    borderRightColor: '#d4af37',
  },
  creditTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c5f2d',
    textAlign: 'right',
  },
  creditSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'left',
    marginTop: 3,
  },
  creditName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
    marginTop: 8,
  },
  creditNameEn: {
    fontSize: 14,
    color: '#666',
    textAlign: 'left',
    marginTop: 3,
  },
});