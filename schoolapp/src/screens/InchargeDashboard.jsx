// // import React from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// // export default function InchargeDashboard({ navigation, route }) {
// //   const { name } = route.params;

// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Incharge Dashboard</Text>
// //       <Text style={styles.subtitle}>Welcome, {name}</Text>

// //       {/* Button to navigate to the new InchargeViewStd screen */}
// //       <TouchableOpacity
// //         style={styles.btn}
// //         onPress={() => navigation.navigate('InchargeViewStd')} // <-- updated here
// //       >
// //         <Text style={styles.btnText}>📋 View Students</Text>
// //       </TouchableOpacity>
// //       <TouchableOpacity
// //   style={styles.btn}
// //   onPress={() => navigation.navigate('InchargeAttendance', { incharge_id: route.params.incharge_id })}
// // >
// //   <Text style={styles.btnText}>📝 Mark Attendance</Text>
// // </TouchableOpacity>

// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { 
// //     flex: 1, 
// //     justifyContent: 'center', 
// //     alignItems: 'center' 
// //   },
// //   title: { 
// //     fontSize: 22, 
// //     fontWeight: 'bold' 
// //   },
// //   subtitle: { 
// //     marginBottom: 30 
// //   },
// //   btn: {
// //     width: '80%',
// //     backgroundColor: '#1976d2',
// //     padding: 15,
// //     borderRadius: 6,
// //     marginBottom: 15
// //   },
// //   btnText: { 
// //     color: '#fff', 
// //     textAlign: 'center', 
// //     fontWeight: 'bold' 
// //   },
// // });
// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function InchargeDashboard({ navigation, route }) {
//   const { name, incharge_id } = route.params;

//   const handleLogout = () => {
//     Alert.alert(
//       'Logout',
//       'Are you sure you want to logout?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Logout',
//           style: 'destructive',
//           onPress: async () => {
//             await AsyncStorage.removeItem('inchargeLoggedIn');
//             await AsyncStorage.removeItem('inchargeData');
//             navigation.replace('InchargeLogin');
//           }
//         }
//       ]
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.welcomeText}>Welcome, Incharge</Text>
//           <Text style={styles.inchargeName}>{name}</Text>
//         </View>
//         <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Navigation Options */}
//       <View style={styles.content}>
//         <TouchableOpacity
//           style={styles.btn}
//           onPress={() => navigation.navigate('InchargeViewStd')}
//         >
//           <Text style={styles.btnText}>View Students</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.btn}
//           onPress={() => navigation.navigate('InchargeAttendance', { incharge_id: incharge_id })}
//         >
//           <Text style={styles.btnText}>Mark Attendance</Text>
//         </TouchableOpacity>
//       </View>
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
//     backgroundColor: '#1976d2',
//     padding: 20,
//     paddingTop: 50,
//   },
//   welcomeText: {
//     color: '#fff',
//     fontSize: 14,
//     opacity: 0.9,
//   },
//   inchargeName: {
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
//   content: {
//     flex: 1,
//     padding: 20,
//     paddingTop: 30,
//   },
//   btn: {
//     backgroundColor: '#1976d2',
//     padding: 18,
//     borderRadius: 10,
//     marginBottom: 15,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//   },
//   btnText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });




import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function InchargeDashboard({ navigation, route }) {
  const { name, incharge_id } = route.params;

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
            await AsyncStorage.removeItem('inchargeLoggedIn');
            await AsyncStorage.removeItem('inchargeData');
            navigation.replace('InchargeLogin');
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome, Incharge</Text>
          <Text style={styles.inchargeName}>{name}</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Options */}
      <View style={styles.content}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('InchargeViewStd')}
        >
          <Text style={styles.btnText}>View Students</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('InchargeAttendance', { incharge_id: incharge_id })}
        >
          <Text style={styles.btnText}>Mark Attendance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('InchargeEvenAttendance', { incharge_id: incharge_id })}
        >
          <Text style={styles.btnText}>Mark Evening Attendance</Text>
        </TouchableOpacity>
      </View>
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
  inchargeName: {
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
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 30,
  },
  btn: {
    backgroundColor: '#1976d2',
    padding: 18,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});