# 📱 مدرسة مرج الحمام المهنية - تطبيق الجوال
# Marj Al-Hamam Vocational School - Mobile App

## 🎯 نظرة عامة / Overview

هذا تطبيق جوال كامل لمدرسة مرج الحمام المهنية للبنين، تم تطويره باستخدام Expo و React Native.

This is a complete mobile application for Marj Al-Hamam Vocational School for Boys, built with Expo and React Native.

## ✨ المميزات / Features

### الشاشات المتاحة / Available Screens:
1. **الشاشة الرئيسية / Home Screen**
   - شعار المدرسة والمعلومات الأساسية
   - الرؤية والرسالة
   - إحصائيات المدرسة (37 عاماً، 5 تخصصات، +1000 خريج، +50 معلم)
   - قائمة التنقل الرئيسية

2. **من نحن / About Us**
   - تاريخ المدرسة منذ 1987
   - الرؤية والرسالة التفصيلية
   - التخصصات المعتمدة من بيرسون
   - إنجازات المدرسة
   - الخطة التطويرية
   - الفريق والاعتمادات

3. **التخصصات / Specializations**
   - الهندسة (Engineering)
   - الأعمال (Business)
   - تكنولوجيا المعلومات (IT)
   - الضيافة (Hospitality)
   - الزراعة (Agriculture)

4. **تسجيل الدخول / Login**
   - 6 أنواع مستخدمين:
     * المدير ومدراء الأقسام
     * المعلم
     * الطالب
     * ولي الأمر
     * المشرف
     * وزارة التربية والتعليم

5. **اتصل بنا / Contact**
   - العنوان والموقع
   - رقم الهاتف (قابل للاتصال مباشرة)
   - البريد الإلكتروني (قابل للإرسال مباشرة)
   - روابط وسائل التواصل الاجتماعي
   - ساعات العمل

## 🚀 بناء ملف APK / Building APK

### الخطوة 1: التحضير / Step 1: Preparation

تأكد من أن لديك حساب Expo:
1. قم بالتسجيل على https://expo.dev
2. قم بتثبيت Expo CLI على جهازك المحلي:
```bash
npm install -g expo-cli
```

### الخطوة 2: تسجيل الدخول / Step 2: Login

```bash
cd /app/frontend
expo login
```

### الخطوة 3: بناء APK / Step 3: Build APK

#### الطريقة الأولى: البناء السحابي (موصى به) / Method 1: Cloud Build (Recommended)

```bash
# بناء APK للأندرويد
eas build -p android --profile preview

# أو للحصول على ملف APK قابل للتثبيت مباشرة
eas build -p android --profile preview --apk
```

#### الطريقة الثانية: البناء المحلي / Method 2: Local Build

```bash
# تثبيت أدوات البناء المحلي
npm install -g eas-cli

# تكوين المشروع
eas build:configure

# البناء المحلي
eas build --platform android --local
```

### الخطوة 4: التنزيل / Step 4: Download

بعد اكتمال البناء، ستحصل على رابط لتحميل ملف APK. قم بتنزيله وتثبيته على أجهزة Android.

After the build completes, you'll get a download link for the APK. Download and install it on Android devices.

## 📦 متطلبات النظام / System Requirements

### للتطوير / For Development:
- Node.js 18+
- Yarn أو npm
- Expo CLI
- Android Studio (للبناء المحلي)

### للتشغيل / For Running:
- Android 5.0+ (API level 21+)
- 50 MB مساحة تخزين
- اتصال بالإنترنت (اختياري)

## 🛠️ التكنولوجيا المستخدمة / Tech Stack

- **Framework**: Expo (React Native)
- **Navigation**: Expo Router
- **Language**: TypeScript
- **UI Components**: React Native Core Components
- **Icons**: @expo/vector-icons (Ionicons)
- **Styling**: StyleSheet API
- **RTL Support**: Built-in I18nManager

## 📱 اختبار التطبيق / Testing the App

### اختبار على الجهاز مباشرة / Test on Device:

1. قم بتثبيت تطبيق Expo Go من Google Play Store
2. افتح Expo Go
3. امسح رمز QR الظاهر في terminal أو على صفحة الويب
4. سيتم تحميل التطبيق مباشرة على جهازك

### معلومات الاتصال / Connection Info:

يمكنك الوصول للتطبيق عبر:
- Web: http://localhost:3000
- Expo Go: استخدم QR code من الـ terminal

## 🎨 التخصيص / Customization

### الألوان الرئيسية / Main Colors:
- الأخضر الداكن (Primary): #2c5f2d
- الذهبي (Accent): #d4af37
- الأحمر: #dc2626
- الأزرق: #2563eb

### الخطوط / Fonts:
التطبيق يدعم اللغة العربية بالكامل مع RTL (Right-to-Left) layout

## 📝 ملاحظات مهمة / Important Notes

1. التطبيق لا يحتاج إلى backend حالياً - جميع البيانات ثابتة (static)
2. تسجيل الدخول معطل حالياً (يمكن تفعيله لاحقاً بإضافة backend)
3. التطبيق يدعم الأجهزة اللوحية (tablets) أيضاً
4. جميع الشاشات محسّنة للأجهزة المحمولة

## 🔧 التطوير المستقبلي / Future Development

يمكن إضافة:
- نظام تسجيل الدخول الفعلي
- قاعدة بيانات للطلاب والمعلمين
- نظام الإشعارات Push Notifications
- نظام الدرجات والتقييم
- التقويم الأكاديمي
- مكتبة الموارد التعليمية

## 📞 الدعم / Support

للحصول على الدعم أو الإبلاغ عن مشاكل:
- Email: info@marjalhamam-school.edu.jo
- Phone: +962 6 123 4567

## 📄 الترخيص / License

جميع الحقوق محفوظة © مدرسة مرج الحمام المهنية للبنين 2025
All Rights Reserved © Marj Al-Hamam Vocational School for Boys 2025

---

## 🚀 البدء السريع / Quick Start

```bash
# 1. التثبيت
cd /app/frontend
yarn install

# 2. التشغيل
yarn start

# 3. المسح بواسطة Expo Go
# امسح QR code الظاهر بكاميرا جهازك

# 4. البناء
eas build -p android --profile preview
```

## 🎓 تم تطويره بواسطة / Developed By

طلاب الأول ثانوي - إدارة أعمال
First-Year Business Administration Students

بإدارة:
- المدير الفاضل: محمود درويش
- الأستاذ: حمزة المناصير
- تطوير وتنسيق: عبد الملك أحمد نعيم

Supervised by:
- Principal: Mahmoud Darwish
- Instructor: Hamzeh Al-Manaseer
- Development: Abdul Malik Ahmad Naeem

---

تم إنشاء هذا التطبيق بنجاح! 🎉
App created successfully! 🎉
