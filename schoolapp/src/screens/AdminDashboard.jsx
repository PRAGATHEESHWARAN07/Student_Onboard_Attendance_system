// // // // import React from 'react';
// // // // import { View, Text, StyleSheet } from 'react-native';

// // // // export default function AdminDashboard() {
// // // //   return (
// // // //     <View style={styles.container}>
// // // //       <Text style={styles.title}>Admin Dashboard</Text>
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// // // //   title: { fontSize: 20, fontWeight: 'bold' },
// // // // });


// // // import React, { useState } from 'react';
// // // import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// // // import AddIncharge from './AddIncharge';
// // // import ViewIncharge from './ViewIncharge';

// // // export default function AdminDashboard() {
// // //   const [screen, setScreen] = useState('add');

// // //   return (
// // //     <View style={{ flex: 1 }}>
// // //       {/* NAV BAR */}
// // //       <View style={styles.navbar}>
// // //         <TouchableOpacity onPress={() => setScreen('add')}>
// // //           <Text style={styles.navText}>Add Incharge</Text>
// // //         </TouchableOpacity>

// // //         <TouchableOpacity onPress={() => setScreen('view')}>
// // //           <Text style={styles.navText}>View Incharge</Text>
// // //         </TouchableOpacity>
// // //       </View>

// // //       {/* CONTENT */}
// // //       {screen === 'add' ? <AddIncharge /> : <ViewIncharge />}
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   navbar: {
// // //     flexDirection: 'row',
// // //     justifyContent: 'space-around',
// // //     backgroundColor: '#1976d2',
// // //     padding: 15,
// // //   },
// // //   navText: {
// // //     color: '#fff',
// // //     fontWeight: 'bold',
// // //   },
// // // });
// // import React, { useState } from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// // import AddIncharge from './AddIncharge';
// // import ViewIncharge from './ViewIncharge';
// // import AddStudent from './AddStudent';
// // import ViewStudents from './ViewStudents';

// // export default function AdminDashboard() {
// //   const [screen, setScreen] = useState('addIncharge');

// //   const renderScreen = () => {
// //     switch (screen) {
// //       case 'addIncharge':
// //         return <AddIncharge />;
// //       case 'viewIncharge':
// //         return <ViewIncharge />;
// //       case 'addStudent':
// //         return <AddStudent />;
// //       case 'viewStudent':
// //         return <ViewStudents />;
// //       default:
// //         return null;
// //     }
// //   };

// //   return (
// //     <View style={{ flex: 1 }}>
// //       {/* NAV BAR */}
// //       <View style={styles.navbar}>
// //         <TouchableOpacity onPress={() => setScreen('addIncharge')}>
// //           <Text style={styles.navText}>Add Incharge</Text>
// //         </TouchableOpacity>

// //         <TouchableOpacity onPress={() => setScreen('viewIncharge')}>
// //           <Text style={styles.navText}>View Incharge</Text>
// //         </TouchableOpacity>

// //         <TouchableOpacity onPress={() => setScreen('addStudent')}>
// //           <Text style={styles.navText}>Add Student</Text>
// //         </TouchableOpacity>

// //         <TouchableOpacity onPress={() => setScreen('viewStudent')}>
// //           <Text style={styles.navText}>View Student</Text>
// //         </TouchableOpacity>
// //       </View>

// //       {/* CONTENT */}
// //       <View style={{ flex: 1 }}>
// //         {renderScreen()}
// //       </View>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   navbar: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-around',
// //     backgroundColor: '#1976d2',
// //     paddingVertical: 15,
// //     flexWrap: 'wrap',
// //   },
// //   navText: {
// //     color: '#fff',
// //     fontWeight: 'bold',
// //     margin: 5,
// //   },
// // });



// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import * as Location from 'expo-location';

// import AddIncharge from './AddIncharge';
// import ViewIncharge from './ViewIncharge';
// import AddStudent from './AddStudent';
// import ViewStudents from './ViewStudents';

// export default function AdminDashboard() {
//   const [screen, setScreen] = useState('addIncharge');
//   const [loading, setLoading] = useState(false);

//   // 🔹 SHARE LOCATION FUNCTION
//   const shareLocation = async () => {
//     try {
//       setLoading(true);

//       // Ask permission
//       let { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== 'granted') {
//         Alert.alert('Permission Denied', 'Location access is required');
//         setLoading(false);
//         return;
//       }

//       // Get real-time location
//       let location = await Location.getCurrentPositionAsync({
//         accuracy: Location.Accuracy.High,
//       });

//       const { latitude, longitude } = location.coords;

//       // Send to backend
//       const response = await fetch(
//         'http://192.168.1.7:5000/share-location',
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             latitude,
//             longitude,
//           }),
//         }
//       );

//       const result = await response.json();

//       if (result.status === 'success') {
//         Alert.alert(
//           'Location Shared',
//           `Latitude: ${latitude}\nLongitude: ${longitude}`
//         );
//       } else {
//         Alert.alert('Error', 'Failed to save location');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Server not reachable');
//     }

//     setLoading(false);
//   };

//   const renderScreen = () => {
//     switch (screen) {
//       case 'addIncharge':
//         return <AddIncharge />;
//       case 'viewIncharge':
//         return <ViewIncharge />;
//       case 'addStudent':
//         return <AddStudent />;
//       case 'viewStudent':
//         return <ViewStudents />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       {/* 🔹 NAV BAR */}
//       <View style={styles.navbar}>
//         <TouchableOpacity onPress={() => setScreen('addIncharge')}>
//           <Text style={styles.navText}>Add Incharge</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => setScreen('viewIncharge')}>
//           <Text style={styles.navText}>View Incharge</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => setScreen('addStudent')}>
//           <Text style={styles.navText}>Add Student</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => setScreen('viewStudent')}>
//           <Text style={styles.navText}>View Student</Text>
//         </TouchableOpacity>

//         {/* 📍 SHARE LOCATION BUTTON */}
//         <TouchableOpacity onPress={shareLocation}>
//           <Text style={styles.navText}>
//             {loading ? 'Sharing...' : '📍 Share Location'}
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* 🔹 CONTENT */}
//       <View style={{ flex: 1 }}>{renderScreen()}</View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   navbar: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     backgroundColor: '#1976d2',
//     paddingVertical: 15,
//     flexWrap: 'wrap',
//   },
//   navText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     margin: 6,
//   },
// });
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AddIncharge from './AddIncharge';
import ViewIncharge from './ViewIncharge';
import AddStudent from './AddStudent';
import ViewStudents from './ViewStudents';

export default function AdminDashboard({ navigation, route }) {
  const [screen, setScreen] = useState('addIncharge');
  const [loading, setLoading] = useState(false);
  
  const adminName = route?.params?.name || 'Admin';

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('adminLoggedIn');
            await AsyncStorage.removeItem('adminData');
            navigation.replace('AdminLogin');
          }
        }
      ]
    );
  };

  const shareLocation = async () => {
    try {
      setLoading(true);

      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location access is required');
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;

      const response = await fetch(
        'http://192.168.1.8:5000/share-location',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            latitude,
            longitude,
          }),
        }
      );

      const result = await response.json();

      if (result.status === 'success') {
        Alert.alert(
          'Location Shared',
          `Latitude: ${latitude}\nLongitude: ${longitude}`
        );
      } else {
        Alert.alert('Error', 'Failed to save location');
      }
    } catch (error) {
      Alert.alert('Error', 'Server not reachable');
    }

    setLoading(false);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'addIncharge':
        return <AddIncharge />;
      case 'viewIncharge':
        return <ViewIncharge />;
      case 'addStudent':
        return <AddStudent />;
      case 'viewStudent':
        return <ViewStudents />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome, Admin</Text>
          <Text style={styles.adminName}>{adminName}</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Nav Bar */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.navScrollContainer}
        contentContainerStyle={styles.navbar}
      >
        <TouchableOpacity 
          style={[styles.navItem, screen === 'addIncharge' && styles.navItemActive]}
          onPress={() => setScreen('addIncharge')}
        >
          <Text style={[styles.navText, screen === 'addIncharge' && styles.navTextActive]}>
            Add Incharge
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navItem, screen === 'viewIncharge' && styles.navItemActive]}
          onPress={() => setScreen('viewIncharge')}
        >
          <Text style={[styles.navText, screen === 'viewIncharge' && styles.navTextActive]}>
            View Incharge
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navItem, screen === 'addStudent' && styles.navItemActive]}
          onPress={() => setScreen('addStudent')}
        >
          <Text style={[styles.navText, screen === 'addStudent' && styles.navTextActive]}>
            Add Student
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navItem, screen === 'viewStudent' && styles.navItemActive]}
          onPress={() => setScreen('viewStudent')}
        >
          <Text style={[styles.navText, screen === 'viewStudent' && styles.navTextActive]}>
            View Student
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.locationBtn}
          onPress={shareLocation}
          disabled={loading}
        >
          <Text style={styles.locationBtnText}>
            {loading ? 'Sharing...' : 'Share Location'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Content */}
      <View style={styles.content}>{renderScreen()}</View>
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
    backgroundColor: '#1976d2',
    padding: 20,
    paddingTop: 50,
  },
  welcomeText: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
  },
  adminName: {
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
  navScrollContainer: {
    backgroundColor: '#fff',
    maxHeight: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  navItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  navItemActive: {
    borderBottomColor: '#1976d2',
  },
  navText: {
    color: '#666',
    fontWeight: '500',
    fontSize: 14,
  },
  navTextActive: {
    color: '#1976d2',
    fontWeight: '700',
  },
  locationBtn: {
    backgroundColor: '#4caf50',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginLeft: 10,
  },
  locationBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  content: {
    flex: 1,
  },
});