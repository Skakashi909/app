import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function LoginScreen() {
  const userRoles = [
    {
      icon: 'person-circle',
      color: '#dc2626',
      title: 'المدير ومدراء الأقسام',
      titleEn: 'Principal & Department Managers',
      description: 'وصول كامل لإدارة المنصة',
      descriptionEn: 'Full access to platform management',
    },
    {
      icon: 'school',
      color: '#2563eb',
      title: 'المعلم',
      titleEn: 'Teacher',
      description: 'إدارة الدروس والدرجات',
      descriptionEn: 'Manage lessons and grades',
    },
    {
      icon: 'book',
      color: '#16a34a',
      title: 'الطالب',
      titleEn: 'Student',
      description: 'عرض الدروس والواجبات',
      descriptionEn: 'View lessons and assignments',
    },
    {
      icon: 'people',
      color: '#ca8a04',
      title: 'ولي الأمر',
      titleEn: 'Parent',
      description: 'متابعة تقدم الطالب',
      descriptionEn: 'Track student progress',
    },
    {
      icon: 'eye',
      color: '#7c3aed',
      title: 'المشرف',
      titleEn: 'Supervisor',
      description: 'الإشراف والمتابعة',
      descriptionEn: 'Supervision and monitoring',
    },
    {
      icon: 'business',
      color: '#0891b2',
      title: 'وزارة التربية والتعليم',
      titleEn: 'Ministry of Education',
      description: 'دخول خاص لموظفي الوزارة',
      descriptionEn: 'Special access for ministry staff',
    },
  ];

  const handleRolePress = (role: string) => {
    Alert.alert(
      'تسجيل الدخول',
      `هذه الميزة متاحة في النسخة الكاملة من المنصة. الرجاء التواصل مع إدارة المدرسة للحصول على بيانات الدخول.\n\nThis feature is available in the full version of the platform. Please contact school administration for login credentials.`,
      [
        {
          text: 'حسناً',
          style: 'default',
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="log-in" size={50} color="#2c5f2d" />
          <Text style={styles.headerTitle}>تسجيل الدخول للمنصة التعليمية</Text>
          <Text style={styles.headerSubtitle}>Login to Educational Platform</Text>
          <Text style={styles.headerDescription}>
            اختر نوع الحساب الخاص بك للدخول إلى المنصة
          </Text>
        </View>

        {/* Role Cards */}
        {userRoles.map((role, index) => (
          <TouchableOpacity
            key={index}
            style={styles.roleCard}
            onPress={() => handleRolePress(role.title)}
            activeOpacity={0.7}>
            <View style={[styles.roleIconContainer, { backgroundColor: role.color }]}>
              <Ionicons name={role.icon as any} size={40} color="#fff" />
            </View>
            <View style={styles.roleContent}>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.roleTitleEn}>{role.titleEn}</Text>
              <Text style={styles.roleDescription}>{role.description}</Text>
              <Text style={styles.roleDescriptionEn}>{role.descriptionEn}</Text>
            </View>
            <Ionicons name="chevron-back" size={24} color="#999" />
          </TouchableOpacity>
        ))}

        {/* Info Section */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={30} color="#2c5f2d" />
          <Text style={styles.infoText}>
            للحصول على بيانات الدخول، يرجى التواصل مع إدارة المدرسة
          </Text>
          <Text style={styles.infoTextEn}>
            To obtain login credentials, please contact school administration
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c5f2d',
    marginTop: 12,
    textAlign: 'center',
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
  },
  roleCard: {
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
  roleIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
  roleContent: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
  },
  roleTitleEn: {
    fontSize: 12,
    color: '#666',
    textAlign: 'left',
    marginTop: 2,
  },
  roleDescription: {
    fontSize: 14,
    color: '#555',
    textAlign: 'right',
    marginTop: 4,
  },
  roleDescriptionEn: {
    fontSize: 12,
    color: '#666',
    textAlign: 'left',
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: '#e8f5e9',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2c5f2d',
  },
  infoText: {
    fontSize: 16,
    color: '#2c5f2d',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 24,
  },
  infoTextEn: {
    fontSize: 14,
    color: '#2c5f2d',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
});