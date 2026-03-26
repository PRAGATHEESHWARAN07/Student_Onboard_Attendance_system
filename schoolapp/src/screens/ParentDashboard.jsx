// import React, { useState, useEffect, useCallback } from 'react';
// import { 
//   View, 
//   Text, 
//   TouchableOpacity, 
//   StyleSheet, 
//   FlatList, 
//   Alert, 
//   ActivityIndicator,
//   RefreshControl,
//   Dimensions
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import MapView, { Marker } from 'react-native-maps';

// const BASE_URL = "http://192.168.1.8:5000";
// const { width } = Dimensions.get('window');

// export default function ParentDashboard({ navigation }) {
//   const [activeTab, setActiveTab] = useState('attendance');
//   const [studentData, setStudentData] = useState(null);
//   const [attendance, setAttendance] = useState([]);
//   const [busLocation, setBusLocation] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);

//   useEffect(() => {
//     loadStudentData();
//   }, []);

//   useEffect(() => {
//     if (studentData) {
//       if (activeTab === 'attendance') {
//         fetchAttendance();
//       } else {
//         fetchBusLocation();
//       }
//     }
//   }, [activeTab, studentData]);

//   const loadStudentData = async () => {
//     try {
//       const data = await AsyncStorage.getItem('studentData');
//       if (data) {
//         setStudentData(JSON.parse(data));
//       }
//     } catch (err) {
//       console.log("Load student data error:", err);
//     }
//   };

//   const fetchAttendance = async () => {
//     if (!studentData) return;
    
//     try {
//       setLoading(true);
//       const response = await fetch(`${BASE_URL}/parent/attendance/${studentData.student_id}`);
//       const result = await response.json();
      
//       if (result.success) {
//         setAttendance(result.attendance);
//       } else {
//         setAttendance([]);
//       }
//     } catch (err) {
//       console.log("Fetch attendance error:", err);
//       Alert.alert('Error', 'Unable to fetch attendance records');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const fetchBusLocation = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`${BASE_URL}/parent/bus-location`);
//       const result = await response.json();
      
//       if (result.success) {
//         setBusLocation(result.location);
//       } else {
//         setBusLocation(null);
//         Alert.alert('Info', result.message || 'No bus location available');
//       }
//     } catch (err) {
//       console.log("Fetch bus location error:", err);
//       Alert.alert('Error', 'Unable to fetch bus location');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const onRefresh = useCallback(() => {
//     setRefreshing(true);
//     if (activeTab === 'attendance') {
//       fetchAttendance();
//     } else {
//       fetchBusLocation();
//     }
//   }, [activeTab, studentData]);

//   const handleLogout = async () => {
//     Alert.alert(
//       'Logout',
//       'Are you sure you want to logout?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Logout',
//           style: 'destructive',
//           onPress: async () => {
//             await AsyncStorage.removeItem('parentLoggedIn');
//             await AsyncStorage.removeItem('studentData');
//             navigation.replace('ParentLogin');
//           }
//         }
//       ]
//     );
//   };

//   const renderAttendanceItem = ({ item }) => (
//     <View style={styles.attendanceCard}>
//       <View style={styles.attendanceHeader}>
//         <Text style={styles.attendanceDate}>{item.date}</Text>
//         <View style={[
//           styles.statusBadge,
//           { backgroundColor: item.attendance_status === 'present' ? '#4caf50' : '#ff9800' }
//         ]}>
//           <Text style={styles.statusText}>
//             {item.attendance_status === 'present' ? 'Present' : 'Pending'}
//           </Text>
//         </View>
//       </View>
//       <Text style={styles.attendanceTime}>Recorded: {item.created_at}</Text>
//     </View>
//   );

//   const renderAttendanceTab = () => (
//     <FlatList
//       data={attendance}
//       keyExtractor={(item) => item.attendance_id.toString()}
//       renderItem={renderAttendanceItem}
//       contentContainerStyle={styles.listContainer}
//       refreshControl={
//         <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#388e3c']} />
//       }
//       ListEmptyComponent={
//         !loading && (
//           <View style={styles.emptyContainer}>
//             <Text style={styles.emptyText}>No attendance records found</Text>
//           </View>
//         )
//       }
//     />
//   );

//   const renderMapTab = () => (
//     <View style={styles.mapContainer}>
//       {busLocation ? (
//         <>
//           <MapView
//             style={styles.map}
//             initialRegion={{
//               latitude: busLocation.latitude,
//               longitude: busLocation.longitude,
//               latitudeDelta: 0.01,
//               longitudeDelta: 0.01,
//             }}
//             region={{
//               latitude: busLocation.latitude,
//               longitude: busLocation.longitude,
//               latitudeDelta: 0.01,
//               longitudeDelta: 0.01,
//             }}
//           >
//             <Marker
//               coordinate={{
//                 latitude: busLocation.latitude,
//                 longitude: busLocation.longitude,
//               }}
//               title="School Bus"
//               description={`Last updated: ${busLocation.last_updated}`}
//             />
//           </MapView>
//           <View style={styles.locationInfo}>
//             <Text style={styles.locationTitle}>Bus Location</Text>
//             <Text style={styles.locationText}>
//               Lat: {busLocation.latitude.toFixed(6)}, Lng: {busLocation.longitude.toFixed(6)}
//             </Text>
//             <Text style={styles.locationTime}>
//               Last Updated: {busLocation.last_updated}
//             </Text>
//             <TouchableOpacity style={styles.refreshBtn} onPress={fetchBusLocation}>
//               <Text style={styles.refreshBtnText}>Refresh Location</Text>
//             </TouchableOpacity>
//           </View>
//         </>
//       ) : (
//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>No active bus location available today</Text>
//           <TouchableOpacity style={styles.refreshBtn} onPress={fetchBusLocation}>
//             <Text style={styles.refreshBtnText}>Check Again</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.welcomeText}>Welcome, Parent</Text>
//           {studentData && (
//             <Text style={styles.studentName}>{studentData.student_name}</Text>
//           )}
//         </View>
//         <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Tabs */}
//       <View style={styles.tabContainer}>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'attendance' && styles.activeTab]}
//           onPress={() => setActiveTab('attendance')}
//         >
//           <Text style={[styles.tabText, activeTab === 'attendance' && styles.activeTabText]}>
//             View Attendance
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'map' && styles.activeTab]}
//           onPress={() => setActiveTab('map')}
//         >
//           <Text style={[styles.tabText, activeTab === 'map' && styles.activeTabText]}>
//             View Map
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Content */}
//       {loading && !refreshing ? (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#388e3c" />
//         </View>
//       ) : (
//         activeTab === 'attendance' ? renderAttendanceTab() : renderMapTab()
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#388e3c',
//     padding: 20,
//     paddingTop: 50,
//   },
//   welcomeText: {
//     color: '#fff',
//     fontSize: 14,
//     opacity: 0.9,
//   },
//   studentName: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   logoutBtn: {
//     backgroundColor: 'rgba(255,255,255,0.2)',
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     borderRadius: 5,
//   },
//   logoutText: {
//     color: '#fff',
//     fontWeight: '600',
//   },
//   tabContainer: {
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e0e0e0',
//   },
//   tab: {
//     flex: 1,
//     paddingVertical: 15,
//     alignItems: 'center',
//     borderBottomWidth: 3,
//     borderBottomColor: 'transparent',
//   },
//   activeTab: {
//     borderBottomColor: '#388e3c',
//   },
//   tabText: {
//     fontSize: 15,
//     color: '#666',
//     fontWeight: '500',
//   },
//   activeTabText: {
//     color: '#388e3c',
//     fontWeight: '700',
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   listContainer: {
//     padding: 15,
//   },
//   attendanceCard: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 15,
//     marginBottom: 10,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//   },
//   attendanceHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 5,
//   },
//   attendanceDate: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//   },
//   statusBadge: {
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   statusText: {
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: '600',
//     textTransform: 'capitalize',
//   },
//   attendanceTime: {
//     fontSize: 12,
//     color: '#888',
//   },
//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingTop: 50,
//   },
//   emptyText: {
//     fontSize: 16,
//     color: '#888',
//     marginBottom: 15,
//   },
//   mapContainer: {
//     flex: 1,
//   },
//   map: {
//     flex: 1,
//   },
//   locationInfo: {
//     backgroundColor: '#fff',
//     padding: 15,
//     borderTopWidth: 1,
//     borderTopColor: '#e0e0e0',
//   },
//   locationTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#333',
//     marginBottom: 5,
//   },
//   locationText: {
//     fontSize: 13,
//     color: '#666',
//     marginBottom: 3,
//   },
//   locationTime: {
//     fontSize: 12,
//     color: '#888',
//     marginBottom: 10,
//   },
//   refreshBtn: {
//     backgroundColor: '#388e3c',
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   refreshBtnText: {
//     color: '#fff',
//     fontWeight: '600',
//   },
// });










import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Alert, 
  ActivityIndicator,
  RefreshControl,
  Dimensions,
  Modal
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MapView, { Marker } from 'react-native-maps';

const BASE_URL = "http://192.168.1.8:5000";
const { width } = Dimensions.get('window');

export default function ParentDashboard({ navigation }) {
  const [activeTab, setActiveTab] = useState('attendance');
  const [studentData, setStudentData] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [evenAttendance, setEvenAttendance] = useState([]);
  const [busLocation, setBusLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showLocationModal, setShowLocationModal] = useState(false);

  useEffect(() => {
    loadStudentData();
  }, []);

  useEffect(() => {
    if (studentData) {
      if (activeTab === 'attendance') {
        fetchAttendance();
      } else if (activeTab === 'evening') {
        fetchEvenAttendance();
      } else {
        fetchBusLocation();
      }
    }
  }, [activeTab, studentData]);

  const loadStudentData = async () => {
    try {
      const data = await AsyncStorage.getItem('studentData');
      if (data) {
        setStudentData(JSON.parse(data));
      }
    } catch (err) {
      console.log("Load student data error:", err);
    }
  };

  const fetchAttendance = async () => {
    if (!studentData) return;
    
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/parent/attendance/${studentData.student_id}`);
      const result = await response.json();
      
      if (result.success) {
        // Sort by date descending (newest first)
        const sorted = result.attendance.sort((a, b) => {
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);
          return dateB - dateA;
        });
        setAttendance(sorted);
      } else {
        setAttendance([]);
      }
    } catch (err) {
      console.log("Fetch attendance error:", err);
      Alert.alert('Error', 'Unable to fetch attendance records');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchEvenAttendance = async () => {
    if (!studentData) return;
    
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/parent/evening-attendance/${studentData.student_id}`);
      const result = await response.json();
      
      if (result.success) {
        // Sort by date descending (newest first)
        const sorted = result.evening_attendance.sort((a, b) => {
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);
          return dateB - dateA;
        });
        setEvenAttendance(sorted);
      } else {
        setEvenAttendance([]);
      }
    } catch (err) {
      console.log("Fetch evening attendance error:", err);
      Alert.alert('Error', 'Unable to fetch evening attendance records');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchBusLocation = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/parent/bus-location`);
      const result = await response.json();
      
      if (result.success) {
        setBusLocation(result.location);
      } else {
        setBusLocation(null);
        Alert.alert('Info', result.message || 'No bus location available');
      }
    } catch (err) {
      console.log("Fetch bus location error:", err);
      Alert.alert('Error', 'Unable to fetch bus location');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    if (activeTab === 'attendance') {
      fetchAttendance();
    } else if (activeTab === 'evening') {
      fetchEvenAttendance();
    } else {
      fetchBusLocation();
    }
  }, [activeTab, studentData]);

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('parentLoggedIn');
            await AsyncStorage.removeItem('studentData');
            navigation.replace('ParentLogin');
          }
        }
      ]
    );
  };

  const handleLocationPress = (latitude, longitude) => {
    if (latitude && longitude) {
      setSelectedLocation({ latitude: parseFloat(latitude), longitude: parseFloat(longitude) });
      setShowLocationModal(true);
    } else {
      Alert.alert('No Location', 'Location not recorded for this attendance');
    }
  };

  const renderAttendanceItem = ({ item }) => (
    <View style={styles.attendanceCard}>
      <View style={styles.attendanceHeader}>
        <View style={styles.attendanceInfo}>
          <Text style={styles.attendanceDate}>{item.date}</Text>
          <View style={[
            styles.statusBadge,
            { backgroundColor: item.attendance_status === 'present' ? '#4caf50' : '#ff9800' }
          ]}>
            <Text style={styles.statusText}>
              {item.attendance_status === 'present' ? 'Present' : 'Pending'}
            </Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.locationBtn}
          onPress={() => handleLocationPress(item.latitude, item.longitude)}
        >
          <Text style={styles.locationBtnText}>📍 Map</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.attendanceTime}>Recorded: {item.created_at}</Text>
    </View>
  );

  const renderEvenAttendanceItem = ({ item }) => (
    <View style={styles.attendanceCard}>
      <View style={styles.attendanceHeader}>
        <View style={styles.attendanceInfo}>
          <Text style={styles.attendanceDate}>{item.date}</Text>
          <View style={[
            styles.statusBadge,
            { backgroundColor: item.attendance_status === 'present' ? '#4caf50' : '#ff9800' }
          ]}>
            <Text style={styles.statusText}>
              {item.attendance_status === 'present' ? 'Present' : 'Pending'}
            </Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.locationBtn}
          onPress={() => handleLocationPress(item.latitude, item.longitude)}
        >
          <Text style={styles.locationBtnText}>📍 Map</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.attendanceTime}>Recorded: {item.created_at}</Text>
    </View>
  );

  const renderAttendanceTab = () => (
    <FlatList
      data={attendance}
      keyExtractor={(item) => item.attendance_id.toString()}
      renderItem={renderAttendanceItem}
      contentContainerStyle={styles.listContainer}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#388e3c']} />
      }
      ListEmptyComponent={
        !loading && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No attendance records found</Text>
          </View>
        )
      }
    />
  );

  const renderEvenAttendanceTab = () => (
    <FlatList
      data={evenAttendance}
      keyExtractor={(item) => item.attendance_id.toString()}
      renderItem={renderEvenAttendanceItem}
      contentContainerStyle={styles.listContainer}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#388e3c']} />
      }
      ListEmptyComponent={
        !loading && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No evening attendance records found</Text>
          </View>
        )
      }
    />
  );

  const renderMapTab = () => (
    <View style={styles.mapContainer}>
      {busLocation ? (
        <>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: busLocation.latitude,
              longitude: busLocation.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            region={{
              latitude: busLocation.latitude,
              longitude: busLocation.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker
              coordinate={{
                latitude: busLocation.latitude,
                longitude: busLocation.longitude,
              }}
              title="School Bus"
              description={`Last updated: ${busLocation.last_updated}`}
            />
          </MapView>
          <View style={styles.locationInfo}>
            <Text style={styles.locationTitle}>Bus Location</Text>
            <Text style={styles.locationText}>
              Lat: {busLocation.latitude.toFixed(6)}, Lng: {busLocation.longitude.toFixed(6)}
            </Text>
            <Text style={styles.locationTime}>
              Last Updated: {busLocation.last_updated}
            </Text>
            <TouchableOpacity style={styles.refreshBtn} onPress={fetchBusLocation}>
              <Text style={styles.refreshBtnText}>Refresh Location</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No active bus location available today</Text>
          <TouchableOpacity style={styles.refreshBtn} onPress={fetchBusLocation}>
            <Text style={styles.refreshBtnText}>Check Again</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome, Parent</Text>
          {studentData && (
            <Text style={styles.studentName}>{studentData.student_name}</Text>
          )}
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'attendance' && styles.activeTab]}
          onPress={() => setActiveTab('attendance')}
        >
          <Text style={[styles.tabText, activeTab === 'attendance' && styles.activeTabText]}>
            Morning
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'evening' && styles.activeTab]}
          onPress={() => setActiveTab('evening')}
        >
          <Text style={[styles.tabText, activeTab === 'evening' && styles.activeTabText]}>
            Evening
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'map' && styles.activeTab]}
          onPress={() => setActiveTab('map')}
        >
          <Text style={[styles.tabText, activeTab === 'map' && styles.activeTabText]}>
            Bus Location
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#388e3c" />
        </View>
      ) : activeTab === 'attendance' ? (
        renderAttendanceTab()
      ) : activeTab === 'evening' ? (
        renderEvenAttendanceTab()
      ) : (
        renderMapTab()
      )}

      {/* Location Modal */}
      <Modal
        visible={showLocationModal}
        transparent={true}
        onRequestClose={() => setShowLocationModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.closeBtn}
              onPress={() => setShowLocationModal(false)}
            >
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
            {selectedLocation && (
              <>
                <MapView
                  style={styles.modalMap}
                  initialRegion={{
                    latitude: selectedLocation.latitude,
                    longitude: selectedLocation.longitude,
                    latitudeDelta: 0.015,
                    longitudeDelta: 0.015,
                  }}
                >
                  <Marker
                    coordinate={selectedLocation}
                    title="Attendance Location"
                  />
                </MapView>
                <View style={styles.modalLocationInfo}>
                  <Text style={styles.modalLocationText}>
                    Latitude: {selectedLocation.latitude.toFixed(8)}
                  </Text>
                  <Text style={styles.modalLocationText}>
                    Longitude: {selectedLocation.longitude.toFixed(8)}
                  </Text>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#388e3c',
    padding: 20,
    paddingTop: 50,
  },
  welcomeText: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
  },
  studentName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#388e3c',
  },
  tabText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#388e3c',
    fontWeight: '700',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 15,
  },
  attendanceCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  attendanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  attendanceInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  attendanceDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  attendanceTime: {
    fontSize: 12,
    color: '#888',
  },
  locationBtn: {
    backgroundColor: '#2196f3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginLeft: 10,
  },
  locationBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    marginBottom: 15,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  locationInfo: {
    backgroundColor: '#fff',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 5,
  },
  locationText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 3,
  },
  locationTime: {
    fontSize: 12,
    color: '#888',
    marginBottom: 10,
  },
  refreshBtn: {
    backgroundColor: '#388e3c',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  refreshBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    height: '80%',
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
  },
  closeBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10,
    backgroundColor: '#ff6b6b',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalMap: {
    flex: 1,
  },
  modalLocationInfo: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  modalLocationText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    marginBottom: 5,
  },
});