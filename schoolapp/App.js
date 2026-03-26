// // MUST BE FIRST LINE
// import 'react-native-gesture-handler';

// import React, { useState } from 'react';
// import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import axios from 'axios';

// const Stack = createStackNavigator();
// const BASE_URL = "http://10.188.197.59:5000"; // change if needed

// /* ---------------- HOME ---------------- */
// function HomeScreen({ navigation }) {
//   return (
//     <View style={styles.container}>
//       <Button title="Admin" onPress={() => navigation.navigate('AdminLogin')} />
//       <View style={styles.space} />
//       <Button title="Incharge" onPress={() => navigation.navigate('InchargeLogin')} />
//       <View style={styles.space} />
//       <Button title="Parents" onPress={() => navigation.navigate('ParentLogin')} />
//     </View>
//   );
// }

// /* ---------------- ADMIN ---------------- */
// function AdminLogin({ navigation }) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const login = () => {
//     if (username === 'admin' && password === 'admin') {
//       navigation.navigate('AdminDashboard');
//     } else {
//       Alert.alert('Invalid Admin Credentials');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TextInput
//         placeholder="Username"
//         onChangeText={setUsername}
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Password"
//         secureTextEntry={true}
//         onChangeText={setPassword}
//         style={styles.input}
//       />

//       <Button title="Login" onPress={login} />
//     </View>
//   );
// }

// function AdminDashboard() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Admin Dashboard</Text>
//     </View>
//   );
// }

// /* ---------------- INCHARGE ---------------- */
// function InchargeLogin() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Incharge Login</Text>
//       <Text>(Backend can be added later)</Text>
//     </View>
//   );
// }

// /* ---------------- PARENT LOGIN ---------------- */
// function ParentLogin({ navigation }) {
//   const [studentId, setStudentId] = useState('');
//   const [password, setPassword] = useState('');

//   const login = async () => {
//     try {
//       const res = await axios.post(`${BASE_URL}/parent/login`, {
//         student_id: studentId,
//         password: password,
//       });

//       if (res.data.success) {
//         Alert.alert('Login Success');
//       } else {
//         Alert.alert('Invalid Credentials');
//       }
//     } catch (error) {
//       Alert.alert('Server Error');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TextInput
//         placeholder="Student ID"
//         onChangeText={setStudentId}
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Password"
//         secureTextEntry={true}
//         onChangeText={setPassword}
//         style={styles.input}
//       />

//       <Button title="Login" onPress={login} />
//       <View style={styles.space} />
//       <Button title="Register" onPress={() => navigation.navigate('ParentRegister')} />
//     </View>
//   );
// }

// /* ---------------- PARENT REGISTER ---------------- */
// function ParentRegister() {
//   const [form, setForm] = useState({
//     username: '',
//     student_id: '',
//     email: '',
//     mobile: '',
//     password: '',
//   });

//   const register = async () => {
//     try {
//       await axios.post(`${BASE_URL}/parent/register`, form);
//       Alert.alert('Registered Successfully');
//     } catch (error) {
//       Alert.alert('Registration Failed');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TextInput
//         placeholder="Username"
//         onChangeText={(v) => setForm({ ...form, username: v })}
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Student ID"
//         onChangeText={(v) => setForm({ ...form, student_id: v })}
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Email"
//         onChangeText={(v) => setForm({ ...form, email: v })}
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Mobile Number"
//         onChangeText={(v) => setForm({ ...form, mobile: v })}
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Password"
//         secureTextEntry={true}
//         onChangeText={(v) => setForm({ ...form, password: v })}
//         style={styles.input}
//       />

//       <Button title="Register" onPress={register} />
//     </View>
//   );
// }

// /* ---------------- APP ---------------- */
// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="AdminLogin" component={AdminLogin} />
//         <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
//         <Stack.Screen name="InchargeLogin" component={InchargeLogin} />
//         <Stack.Screen name="ParentLogin" component={ParentLogin} />
//         <Stack.Screen name="ParentRegister" component={ParentRegister} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// /* ---------------- STYLES ---------------- */
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#999',
//     marginBottom: 10,
//     padding: 10,
//     borderRadius: 5,
//   },
//   space: {
//     height: 10,
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
// });


// // MUST BE FIRST LINE
// import 'react-native-gesture-handler';

// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import AppNavigator from './src/navigation/AppNavigator';

// export default function App() {
//   return (
//     <NavigationContainer>
//       <AppNavigator />
//     </NavigationContainer>
//   );
// }



// MUST BE FIRST LINE
// MUST BE FIRST LINE
import 'react-native-gesture-handler';

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
