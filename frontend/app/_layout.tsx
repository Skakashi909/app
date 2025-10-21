import { Stack } from 'expo-router';
import { I18nManager } from 'react-native';
import { useEffect } from 'react';

// Enable RTL for Arabic
if (!I18nManager.isRTL) {
  I18nManager.allowRTL(true);
  I18nManager.forceRTL(true);
}

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2c5f2d',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="about" options={{ title: 'من نحن' }} />
      <Stack.Screen name="specializations" options={{ title: 'التخصصات' }} />
      <Stack.Screen name="login" options={{ title: 'تسجيل الدخول' }} />
      <Stack.Screen name="contact" options={{ title: 'اتصل بنا' }} />
    </Stack>
  );
}