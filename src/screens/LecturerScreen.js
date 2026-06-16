import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Alert,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { COLORS } from '../utils/colors';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import BLEService from '../services/BLEService';

const LecturerScreen = ({ navigation }) => {
  const [courseCode, setCourseCode] = useState('');
  const [lecturerId, setLecturerId] = useState('');
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [activeSessions, setActiveSessions] = useState([]);

  useEffect(() => {
    BLEService.requestPermissions();
    return () => {
      BLEService.stopBroadcasting();
    };
  }, []);

  const startSession = () => {
    if (!courseCode || !lecturerId) {
      Alert.alert('Error', 'Please enter both course code and lecturer ID');
      return;
    }

    setIsBroadcasting(true);
    BLEService.startBroadcasting(courseCode, lecturerId);

    const session = {
      courseCode,
      lecturerId,
      startTime: new Date().toISOString(),
      active: true,
    };

    setActiveSessions(prev => [session, ...prev]);
    Alert.alert('🎯 Success', `Broadcasting started for ${courseCode}`);
  };

  const stopSession = () => {
    BLEService.stopBroadcasting();
    setIsBroadcasting(false);
    
    setActiveSessions(prev => 
      prev.map(session => 
        session.active ? { ...session, active: false, endTime: new Date().toISOString() } : session
      )
    );
    
    Alert.alert('⏹️ Session Ended', 'Broadcasting stopped');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.secondary} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>👨‍🏫 Lecturer Portal</Text>
          <Text style={styles.headerSubtitle}>Start and manage your sessions</Text>
        </View>

        <Card style={styles.inputCard}>
          <Text style={styles.label}>Course Code</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., CS101"
            placeholderTextColor={COLORS.gray}
            value={courseCode}
            onChangeText={setCourseCode}
            autoCapitalize="characters"
          />
          
          <Text style={[styles.label, { marginTop: 16 }]}>Lecturer ID</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., L001"
            placeholderTextColor={COLORS.gray}
            value={lecturerId}
            onChangeText={setLecturerId}
            autoCapitalize="characters"
          />
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title={isBroadcasting ? '📡 Broadcasting...' : '🚀 Start Broadcasting'}
            onPress={startSession}
            disabled={isBroadcasting}
            type="secondary"
          />
          {isBroadcasting && (
            <Button
              title="⏹️ Stop Session"
              onPress={stopSession}
              type="danger"
              style={styles.stopButton}
            />
          )}
        </View>

        {isBroadcasting && (
          <View style={styles.broadcastingIndicator}>
            <Text style={styles.broadcastingText}>📡 Broadcasting live...</Text>
            <View style={styles.pulseDot} />
          </View>
        )}

        {activeSessions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📋 Session History</Text>
            {activeSessions.map((session, index) => (
              <Card key={index} style={[
                styles.sessionCard,
                session.active && styles.activeSession
              ]}>
                <View style={styles.sessionHeader}>
                  <Text style={styles.sessionCourse}>{session.courseCode}</Text>
                  <View style={[
                    styles.statusBadge,
                    session.active ? styles.activeBadge : styles.endedBadge
                  ]}>
                    <Text style={styles.statusText}>
                      {session.active ? '🟢 Active' : '🔴 Ended'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.sessionDetail}>👤 Lecturer: {session.lecturerId}</Text>
                <Text style={styles.sessionDetail}>
                  🕐 Started: {new Date(session.startTime).toLocaleTimeString()}
                </Text>
                {session.endTime && (
                  <Text style={styles.sessionDetail}>
                    ⏹️ Ended: {new Date(session.endTime).toLocaleTimeString()}
                  </Text>
                )}
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.secondaryLight,
    opacity: 0.9,
  },
  inputCard: {
    marginHorizontal: 20,
    marginTop: -15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  input: {
    fontSize: 16,
    color: COLORS.textPrimary,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.mediumGray,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  stopButton: {
    marginLeft: 10,
    flex: 1,
  },
  broadcastingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    paddingVertical: 12,
    backgroundColor: COLORS.secondary + '20',
    marginHorizontal: 20,
    borderRadius: 12,
  },
  broadcastingText: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.secondary,
    marginRight: 10,
  },
  pulseDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.secondary,
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  sessionCard: {
    backgroundColor: COLORS.white,
  },
  activeSession: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sessionCourse: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  activeBadge: {
    backgroundColor: COLORS.success + '20',
  },
  endedBadge: {
    backgroundColor: COLORS.gray + '20',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sessionDetail: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});

export default LecturerScreen;
