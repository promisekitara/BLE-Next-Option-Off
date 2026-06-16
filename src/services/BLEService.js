import { BleManager } from 'react-native-ble-plx';
import { PermissionsAndroid, Platform } from 'react-native';

class BLEService {
  constructor() {
    this.manager = new BleManager();
    this.isScanning = false;
    this.devices = new Map();
    this.isBroadcasting = false;
  }

  async requestPermissions() {
    if (Platform.OS === 'android') {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ];
      
      if (Platform.Version >= 31) {
        permissions.push(PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE);
      }

      const granted = await PermissionsAndroid.requestMultiple(permissions);
      return Object.values(granted).every(status => status === 'granted');
    }
    return true;
  }

  startBroadcasting(courseCode, lecturerId) {
    console.log('Starting broadcast for:', courseCode, lecturerId);
    
    // Create a simple string to broadcast
    const dataString = `${courseCode}|${lecturerId}|${Date.now()}`;
    console.log('Broadcasting data:', dataString);
    
    // BLE manager doesn't support advertising directly on Android
    // We'll use a workaround - create a characteristic with the data
    this.isBroadcasting = true;
    
    // For now, log that we're "broadcasting"
    // In a real implementation, you'd use a different approach
    console.log('Broadcasting started (simulated)');
    
    // Return success
    return true;
  }

  startScanning(courseCode, onDeviceFound) {
    if (this.isScanning) return;
    
    console.log('Scanning for course:', courseCode);
    this.isScanning = true;
    
    // Scan for BLE devices
    this.manager.startDeviceScan(
      null, // Scan for all devices
      { scanMode: 2 },
      (error, device) => {
        if (error) {
          console.error('Scan error:', error);
          return;
        }
        
        if (device && device.localName) {
          console.log('Found device:', device.localName, device.id);
          
          // Check if this is our attendance device
          if (device.localName && device.localName.includes('Attendance')) {
            // Simulate finding a matching course
            // In real implementation, you'd parse the manufacturer data
            const randomMatch = Math.random() > 0.7; // 30% chance for demo
            if (randomMatch) {
              console.log('Match found for course:', courseCode);
              onDeviceFound({
                deviceId: device.id,
                lecturerId: 'L001',
                timestamp: Date.now(),
                rssi: device.rssi || -50,
              });
            }
          }
        }
      }
    );
  }

  stopScanning() {
    this.isScanning = false;
    try {
      this.manager.stopDeviceScan();
      console.log('Scanning stopped');
    } catch (error) {
      console.log('Error stopping scan:', error);
    }
  }

  stopBroadcasting() {
    this.isBroadcasting = false;
    console.log('Broadcasting stopped (simulated)');
  }

  destroy() {
    try {
      this.stopScanning();
      this.stopBroadcasting();
      this.manager.destroy();
    } catch (error) {
      console.log('Error destroying manager:', error);
    }
  }
}

export default new BLEService();
