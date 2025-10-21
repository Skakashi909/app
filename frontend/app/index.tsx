import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  const stats = [
    { icon: 'school-outline', number: '37', label: 'عاماً من التميز', sublabel: 'منذ 1987' },
    { icon: 'ribbon-outline', number: '5', label: 'تخصصات معتمدة', sublabel: 'بيرسون' },
    { icon: 'people-outline', number: '+1000', label: 'خريج متميز', sublabel: 'في السوق' },
    { icon: 'person-outline', number: '+50', label: 'معلم مؤهل', sublabel: 'وخبير' },
  ];

  const menuItems = [
    { title: 'من نحن', icon: 'book-outline', route: 'about', color: '#2c5f2d' },
    { title: 'التخصصات', icon: 'grid-outline', route: 'specializations', color: '#d4af37' },
    { title: 'تسجيل الدخول', icon: 'log-in-outline', route: 'login', color: '#1e40af' },
    { title: 'اتصل بنا', icon: 'call-outline', route: 'contact', color: '#dc2626' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with Logo */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="school" size={60} color="#fff" />
          </View>
          <Text style={styles.headerTitle}>مدرسة مرج الحمام المهنية للبنين</Text>
          <Text style={styles.headerSubtitle}>وزارة التربية والتعليم</Text>
          <Text style={styles.headerSubtitle}>مديرية التربية والتعليم / لواء ناعور</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroText}>منذ عام 1987 في عهد الملك الحسين بن طلال</Text>
        </View>

        {/* Vision Statement */}
        <View style={styles.visionCard}>
          <Ionicons name="eye-outline" size={30} color="#2c5f2d" />
          <Text style={styles.visionTitle}>رؤيتنا</Text>
          <Text style={styles.visionText}>
            مجتمع مدرسي فاعل، ملتزم، طموح، يسعى للتميز
          </Text>
        </View>

        {/* Mission Statement */}
        <View style={styles.missionCard}>
          <Text style={styles.missionTitle}>رسالتنا</Text>
          <Text style={styles.missionText}>
            توفير فرص متكافئة لجميع طلاب المدارس لتلقي تعليم عالي الجودة، يُمكّنهم من التفكير العلمي والإبداعي، والعمل بروح الفريق، والتعلم مدى الحياة، ويزودهم بالمعارف والمهارات والقيم والمواقف التي تؤهلهم لدخول سوق العمل والمساهمة في نهضة الوطن.
          </Text>
        </View>

        {/* Statistics Grid */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={40} color="#d4af37" />
              <Text style={styles.statNumber}>{stat.number}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statSublabel}>{stat.sublabel}</Text>
            </View>
          ))}
        </View>

        {/* Navigation Menu */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.menuCard, { borderLeftColor: item.color }]}
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.7}>
              <Ionicons name={item.icon as any} size={30} color={item.color} />
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Ionicons name="chevron-back-outline" size={20} color="#666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>جميع الحقوق محفوظة © مدرسة مرج الحمام المهنية للبنين 2025</Text>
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
    backgroundColor: '#2c5f2d',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e0e0e0',
    textAlign: 'center',
  },
  heroSection: {
    backgroundColor: '#d4af37',
    padding: 20,
    alignItems: 'center',
  },
  heroText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  visionCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  visionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginVertical: 10,
  },
  visionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    lineHeight: 24,
  },
  missionCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  missionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginBottom: 12,
    textAlign: 'center',
  },
  missionText: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  statCard: {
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
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginTop: 10,
  },
  statLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginTop: 5,
  },
  statSublabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },
  menuContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  menuCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  menuTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginHorizontal: 15,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});