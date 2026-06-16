import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, SafeAreaView, TouchableOpacity } from 'react-native';
import { COLORS } from './src/utils/colors';
import StudentScreen from './src/screens/StudentScreen';
import LecturerScreen from './src/screens/LecturerScreen';

const App = () => {
  const [screen, setScreen] = useState('home');

  if (screen === 'student') {
    return <StudentScreen />;
  }

  if (screen === 'lecturer') {
    return <LecturerScreen />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.darker} />
      <View style={styles.container}>
        <View style={styles.heroSection}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🎓</Text>
          </View>
          <Text style={styles.title}>Attendance System</Text>
          <Text style={styles.subtitle}>BLE-Powered Smart Attendance</Text>
        </View>

        <View style={styles.cardContainer}>
          <TouchableOpacity
            style={[styles.roleCard, styles.studentCard]}
            onPress={() => setScreen('student')}
            activeOpacity={0.8}
          >
            <View style={styles.roleIconContainer}>
              <Text style={styles.roleIcon}>📚</Text>
            </View>
            <Text style={styles.roleTitle}>Student</Text>
            <Text style={styles.roleDescription}>Mark attendance by scanning</Text>
            <View style={styles.arrowContainer}>
              <Text style={styles.arrow}>→</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, styles.lecturerCard]}
            onPress={() => setScreen('lecturer')}
            activeOpacity={0.8}
          >
            <View style={styles.roleIconContainer}>
              <Text style={styles.roleIcon}>👨‍🏫</Text>
            </View>
            <Text style={styles.roleTitle}>Lecturer</Text>
            <Text style={styles.roleDescription}>Broadcast attendance session</Text>
            <View style={styles.arrowContainer}>
              <Text style={styles.arrow}>→</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by BLE Technology</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.darker,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroSection: {
    backgroundColor: COLORS.darker,
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 50,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.primaryLight,
    marginTop: 4,
    fontWeight: '400',
  },
  cardContainer: {
    paddingHorizontal: 20,
    marginTop: -20,
  },
  roleCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  studentCard: {
    borderLeftWidth: 5,
    borderLeftColor: COLORS.primary,
  },
  lecturerCard: {
    borderLeftWidth: 5,
    borderLeftColor: COLORS.secondary,
  },
  roleIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  roleIcon: {
    fontSize: 28,
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
  },
  roleDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    position: 'absolute',
    bottom: 12,
    left: 90,
  },
  arrowContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    fontSize: 20,
    color: COLORS.primary,
    fontWeight: '600',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
    marginTop: 'auto',
  },
  footerText: {
    fontSize: 13,
    color: COLORS.gray,
    fontWeight: '500',
  },
});

export default App;
