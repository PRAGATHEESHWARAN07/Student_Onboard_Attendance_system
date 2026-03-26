// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const BASE_URL = "http://192.168.1.7:5000";

// export default function ParentLogin({ navigation }) {
//   const [studentIdNumber, setStudentIdNumber] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const login = async () => {
//     if (!studentIdNumber.trim() || !password.trim()) {
//       Alert.alert('Error', 'Please enter Student ID Number and Password');
//       return;
//     }

//     try {
//       setLoading(true);
      
//       const response = await fetch(`${BASE_URL}/parent/login`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           student_id_number: studentIdNumber.trim(),
//           password: password.trim(),
//         }),
//       });

//       const text = await response.text();
//       let result;
//       try {
//         result = JSON.parse(text);
//       } catch {
//         console.log("Server response:", text);
//         Alert.alert('Error', 'Server error. Please try again.');
//         return;
//       }

//       if (result.success) {
//         // Store student data for parent session
//         await AsyncStorage.setItem('parentLoggedIn', 'true');
//         await AsyncStorage.setItem('studentData', JSON.stringify({
//           student_id: result.student_id,
//           student_name: result.student_name,
//           student_id_number: result.student_id_number,
//           email: result.email,
//           mobile: result.mobile,
//           location: result.location,
//         }));
        
//         Alert.alert('Success', `Welcome, parent of ${result.student_name}!`);
//         navigation.replace('ParentDashboard');
//       } else {
//         Alert.alert('Login Failed', result.message || 'Invalid Student ID or Password');
//       }
//     } catch (err) {
//       console.log("Login error:", err);
//       Alert.alert('Error', 'Unable to connect to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Parent Login</Text>
//       <Text style={styles.subtitle}>Login using your child's Student ID</Text>
      
//       <TextInput
//         placeholder="Student ID Number"
//         style={styles.input}
//         value={studentIdNumber}
//         onChangeText={setStudentIdNumber}
//         autoCapitalize="none"
//       />
      
//       <TextInput
//         placeholder="Password"
//         secureTextEntry={true}
//         style={styles.input}
//         value={password}
//         onChangeText={setPassword}
//       />
      
//       <TouchableOpacity 
//         style={[styles.btn, loading && styles.btnDisabled]} 
//         onPress={login}
//         disabled={loading}
//       >
//         {loading ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.btnText}>Login</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { 
//     flex: 1, 
//     justifyContent: 'center', 
//     padding: 20,
//     backgroundColor: '#f5f5f5',
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginBottom: 8,
//     color: '#333',
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 30,
//     color: '#666',
//   },
//   input: { 
//     borderWidth: 1, 
//     borderColor: '#ddd',
//     backgroundColor: '#fff',
//     marginBottom: 15, 
//     padding: 15,
//     borderRadius: 8,
//     fontSize: 16,
//   },
//   btn: {
//     backgroundColor: '#388e3c',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   btnDisabled: {
//     backgroundColor: '#a5d6a7',
//   },
//   btnText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });




import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  ActivityIndicator,
  ImageBackground
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = "http://192.168.1.8:5000";

export default function ParentLogin({ navigation }) {
  const [studentIdNumber, setStudentIdNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!studentIdNumber.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter Student ID Number and Password');
      return;
    }

    try {
      setLoading(true);
      
      const response = await fetch(`${BASE_URL}/parent/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id_number: studentIdNumber.trim(),
          password: password.trim(),
        }),
      });

      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch {
        console.log("Server response:", text);
        Alert.alert('Error', 'Server error. Please try again.');
        return;
      }

      if (result.success) {
        await AsyncStorage.setItem('parentLoggedIn', 'true');
        await AsyncStorage.setItem('studentData', JSON.stringify({
          student_id: result.student_id,
          student_name: result.student_name,
          student_id_number: result.student_id_number,
          email: result.email,
          mobile: result.mobile,
          location: result.location,
        }));
        
        Alert.alert('Success', `Welcome, parent of ${result.student_name}!`);
        navigation.replace('ParentDashboard');
      } else {
        Alert.alert('Login Failed', result.message || 'Invalid Student ID or Password');
      }
    } catch (err) {
      console.log("Login error:", err);
      Alert.alert('Error', 'Unable to connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      // source={require('../images/bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.card}>
        <Text style={styles.title}>Parent Login</Text>
        <Text style={styles.subtitle}>Login using your child's Student ID</Text>
        
        <TextInput
          placeholder="Student ID Number"
          placeholderTextColor="#999"
          style={styles.input}
          value={studentIdNumber}
          onChangeText={setStudentIdNumber}
          autoCapitalize="none"
        />
        
        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry={true}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
        
        <TouchableOpacity 
          style={[styles.btn, loading && styles.btnDisabled]} 
          onPress={login}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Login</Text>
          )}
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 30,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    padding: 25,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
    color: '#161616',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 25,
    color: '#666',
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd',
    backgroundColor: '#fff',
    marginBottom: 15, 
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  btn: {
    backgroundColor: '#7a7e7b',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  btnDisabled: {
    backgroundColor: '#a5d6a7',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
