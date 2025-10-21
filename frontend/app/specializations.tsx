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

export default function SpecializationsScreen() {
  const specializations = [
    {
      icon: 'construct',
      iconBg: '#ef4444',
      title: 'الهندسة',
      titleEn: 'Engineering',
      description: 'التصميم والابتكار التقني',
      descriptionEn: 'Innovation in design and technical creativity',
    },
    {
      icon: 'briefcase',
      iconBg: '#3b82f6',
      title: 'الأعمال',
      titleEn: 'Business',
      description: 'تعلم مبادئ الإدارة والتسويق',
      descriptionEn: 'Principles of management and marketing',
    },
    {
      icon: 'laptop',
      iconBg: '#8b5cf6',
      title: 'تكنولوجيا المعلومات',
      titleEn: 'Information Technology',
      description: 'البرمجة والتقنيات الحديثة',
      descriptionEn: 'Programming and modern technologies',
    },
    {
      icon: 'restaurant',
      iconBg: '#f59e0b',
      title: 'الضيافة',
      titleEn: 'Hospitality',
      description: 'فنون الطبخ وإدارة المطاعم',
      descriptionEn: 'Culinary arts and restaurant management',
    },
    {
      icon: 'leaf',
      iconBg: '#10b981',
      title: 'الزراعة',
      titleEn: 'Agriculture',
      description: 'الزراعة المستدامة والحديثة',
      descriptionEn: 'Sustainable and modern farming practices',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="grid" size={40} color="#2c5f2d" />
          <Text style={styles.headerTitle}>التخصصات المعتمدة</Text>
          <Text style={styles.headerSubtitle}>Accredited Specializations</Text>
          <Text style={styles.headerDescription}>
            بالتعاون مع منظمة بيرسون العالمية، نقدم خمسة تخصصات معتمدة تلبي احتياجات سوق العمل
          </Text>
        </View>

        {/* Specialization Cards */}
        {specializations.map((spec, index) => (
          <View key={index} style={styles.card}>
            <View style={[styles.iconContainer, { backgroundColor: spec.iconBg }]}>
              <Ionicons name={spec.icon as any} size={40} color="#fff" />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{spec.title}</Text>
              <Text style={styles.cardTitleEn}>{spec.titleEn}</Text>
              <View style={styles.divider} />
              <Text style={styles.cardDescription}>{spec.description}</Text>
              <Text style={styles.cardDescriptionEn}>{spec.descriptionEn}</Text>
            </View>
          </View>
        ))}

        {/* Footer Note */}
        <View style={styles.footer}>
          <Ionicons name="checkmark-circle" size={24} color="#2c5f2d" />
          <Text style={styles.footerText}>
            جميع التخصصات معتمدة من منظمة بيرسون العالمية ووزارة التربية والتعليم الأردنية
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
    marginBottom: 12,
  },
  headerDescription: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: '100%',
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  cardTitleEn: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  divider: {
    height: 2,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  cardDescription: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
  },
  cardDescriptionEn: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  footer: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  footerText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    marginRight: 12,
    textAlign: 'right',
    lineHeight: 22,
  },
});