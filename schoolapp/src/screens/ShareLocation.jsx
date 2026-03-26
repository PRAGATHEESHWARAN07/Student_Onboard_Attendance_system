import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = "http://192.168.1.8:5000";
const LOCATION_TASK_NAME = 'background-location-task';

// Define the background task OUTSIDE the component
TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }) => {
  if (error) {
    console.log("Background location error:", error);
    return;
  }
  
  if (data) {
    // FIX: Remove TypeScript assertion, use optional chaining instead
    const { locations } = data;
    const location = locations?.[0];
    
    if (location) {
      try {
        const sharingActive = await AsyncStorage.getItem('locationSharingActive');
        const sharingDate = await AsyncStorage.getItem('locationSharingDate');
        
        if (sharingActive !== 'true') {
          await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
          return;
        }
        
        const today = new Date().toDateString();
        const startDate = sharingDate ? new Date(sharingDate).toDateString() : null;
        
        if (today !== startDate) {
          await AsyncStorage.removeItem('locationSharingActive');
          await AsyncStorage.removeItem('locationSharingDate');
          await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
          return;
        }
        
        await fetch(`${BASE_URL}/update-location`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }),
        });
        
        console.log("Background location sent:", location.coords.latitude, location.coords.longitude);
      } catch (err) {
        console.log("Background location update error:", err);
      }
    }
  }
});

export default function ShareLocation() {
  const [loading, setLoading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    checkSharingStatus();
  }, []);

  const checkSharingStatus = async () => {
    try {
      const sharingActive = await AsyncStorage.getItem('locationSharingActive');
      const sharingDate = await AsyncStorage.getItem('locationSharingDate');
      
      if (sharingActive === 'true' && sharingDate) {
        const today = new Date().toDateString();
        const startDate = new Date(sharingDate).toDateString();
        
        if (today === startDate) {
          setIsSharing(true);
          
          const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
          if (!isRegistered) {
            await startBackgroundLocation();
          }
        } else {
          await stopSharing();
        }
      }
    } catch (err) {
      console.log("Check sharing status error:", err);
    }
  };

  const startBackgroundLocation = async () => {
    try {
      const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
      if (foregroundStatus !== 'granted') {
        Alert.alert("Permission Denied", "Foreground location permission required");
        return false;
      }
      
      const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
      if (backgroundStatus !== 'granted') {
        Alert.alert("Permission Denied", "Background location permission required for continuous tracking");
        return false;
      }
      
      await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
        accuracy: Location.Accuracy.High,
        timeInterval: 60000,
        distanceInterval: 10,
        foregroundService: {
          notificationTitle: "Location Sharing Active",
          notificationBody: "Your location is being shared with the school bus tracker",
          notificationColor: "#388e3c",
        },
        pausesUpdatesAutomatically: false,
        showsBackgroundLocationIndicator: true,
      });
      
      console.log("Background location started");
      return true;
    } catch (err) {
      console.log("Start background location error:", err);
      return false;
    }
  };

  const shareLocation = async () => {
    try {
      setLoading(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permission Denied", "Location permission required");
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;

      const response = await fetch(`${BASE_URL}/share-location`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latitude, longitude }),
      });

      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch {
        console.log("Server response (not JSON):", text);
        Alert.alert("Error", "Server error. Check Flask console.");
        return;
      }

      if (result.success) {
        await AsyncStorage.setItem('locationSharingActive', 'true');
        await AsyncStorage.setItem('locationSharingDate', new Date().toISOString());
        
        const backgroundStarted = await startBackgroundLocation();
        
        if (backgroundStarted) {
          setIsSharing(true);
          Alert.alert(
            "Success", 
            `Location sharing started until midnight.\n\nLat: ${latitude.toFixed(6)}\nLng: ${longitude.toFixed(6)}\n\nLocation will continue to be shared even if you close the app.`
          );
        } else {
          setIsSharing(true);
          Alert.alert(
            "Partial Success", 
            `Location sharing started, but background tracking requires additional permission.\n\nLocation will only update when app is open.`
          );
        }
      } else {
        Alert.alert("Error", result.message || result.error || "Failed to save location");
      }
    } catch (err) {
      console.log("Location error:", err);
      // FIX: Use err.message directly or provide fallback
      Alert.alert("Error", "Failed to share location: " + (err && err.message ? err.message : "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const stopSharing = async () => {
    try {
      const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
      if (isRegistered) {
        await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
      }
      
      await AsyncStorage.removeItem('locationSharingActive');
      await AsyncStorage.removeItem('locationSharingDate');
      
      try {
        await fetch(`${BASE_URL}/stop-location`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({}),
        });
      } catch (err) {
        console.log("Stop location API error:", err);
      }
      
      setIsSharing(false);
      Alert.alert("Stopped", "Location sharing stopped");
    } catch (err) {
      console.log("Stop sharing error:", err);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.btn, isSharing && styles.btnActive]}
        onPress={isSharing ? stopSharing : shareLocation}
        disabled={loading}
      >
        <Text style={styles.btnText}>
          {loading ? "Starting..." : isSharing ? "Stop Sharing" : "Share Location"}
        </Text>
      </TouchableOpacity>
      
      {isSharing && (
        <Text style={styles.statusText}>
          Location sharing active until midnight{'\n'}
          (continues even when app is closed)
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginTop: 20 },
  btn: { backgroundColor: '#388e3c', padding: 15, borderRadius: 8, minWidth: 180, alignItems: 'center' },
  btnActive: { backgroundColor: '#d32f2f' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  statusText: { marginTop: 10, color: '#388e3c', fontSize: 12, textAlign: 'center' },
});