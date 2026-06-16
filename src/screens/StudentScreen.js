import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native';
import BLEService from '../services/BLEService';

const StudentScreen = () => {
  const [courseCode, setCourseCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [scanResults, setScanResults] = useState([]);

  useEffect(() => {
    BLEService.requestPermissions();
    return () => {
      BLEService.stopScanning();
    };
  }, []);

  const startAttendance = async () => {
    if (!courseCode) {
      Alert.alert('Error', 'Please enter course code');
      return;
    }

    setScanResults([]);
    setIsScanning(true);

    BLEService.startScanning(courseCode, (result) => {
      console.log('Device found:', result);
      setScanResults(prev => {
        const exists = prev.find(r => r.deviceId === result.deviceId);
        if (exists) return prev;
        return [...prev, result];
      });
      
      markAttendance(result);
    });

    // Auto stop after 30 seconds
    setTimeout(() => {
      BLEService.stopScanning();
      setIsScanning(false);
      Alert.alert('Scan Complete', 'Attendance scan finished');
    }, 30000);
  };

  const markAttendance = (result) => {
    const record = {
      courseCode,
      lecturerId: result.lecturerId,
      timestamp: new Date().toISOString(),
      signalStrength: result.rssi,
    };
    
    setAttendanceRecords(prev => [...prev, record]);
    Alert.alert('Success', `Attendance marked for ${courseCode}`);
  };

  const stopScanning = () => {
    BLEService.stopScanning();
    setIsScanning(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Student Attendance</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Enter Course Code (e.g., CS101)"
        value={courseCode}
        onChangeText={setCourseCode}
      />
      
      <View style={styles.buttonContainer}>
        <Button
          title={isScanning ? 'Scanning...' : 'Start Attendance'}
          onPress={startAttendance}
          disabled={isScanning}
        />
        {isScanning && (
          <Button title="Stop" onPress={stopScanning} color="red" />
        )}
      </View>

      <View style={styles.resultsContainer}>
        <Text style={styles.subtitle}>Scan Results:</Text>
        {scanResults.length === 0 && (
          <Text style={styles.emptyText}>No results yet. Scanning...</Text>
        )}
        {scanResults.map((result, index) => (
          <View key={index} style={styles.resultItem}>
            <Text>Device: {result.deviceId.slice(0, 8)}</Text>
            <Text>Lecturer ID: {result.lecturerId}</Text>
            <Text>Signal: {result.rssi} dBm</Text>
          </View>
        ))}
      </View>

      <View style={styles.recordsContainer}>
        <Text style={styles.subtitle}>Attendance Records:</Text>
        {attendanceRecords.length === 0 && (
          <Text style={styles.emptyText}>No attendance records yet</Text>
        )}
        {attendanceRecords.map((record, index) => (
          <View key={index} style={styles.recordItem}>
            <Text>Course: {record.courseCode}</Text>
            <Text>Time: {new Date(record.timestamp).toLocaleTimeString()}</Text>
            <Text>Signal: {record.signalStrength} dBm</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 10,
  },
  emptyText: {
    color: '#999',
    fontStyle: 'italic',
    padding: 10,
  },
  resultItem: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recordItem: {
    backgroundColor: '#e8f5e9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  resultsContainer: {
    marginBottom: 10,
  },
  recordsContainer: {
    marginTop: 10,
  },
});

export default StudentScreen;
