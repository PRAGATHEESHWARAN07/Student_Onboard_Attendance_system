// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert
// } from 'react-native';
// import axios from 'axios';

// const BASE_URL = "http://192.168.1.7:5000";

// export default function InchargeLogin({ navigation }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const login = async () => {
//     if (!email || !password) {
//       Alert.alert("Error", "Please enter email and password");
//       return;
//     }

//     try {
//       const res = await axios.post(`${BASE_URL}/incharge/login`, {
//         email: email.trim(),
//         password: password.trim()
//       });

//       console.log("Login response:", res.data);  // Debug: check if incharge_id is returned

//       if (res.data.success) {
//         Alert.alert("Login Success", `Welcome ${res.data.name}`);
//         navigation.replace('InchargeDashboard', {
//           incharge_id: res.data.incharge_id,  // Pass incharge_id directly
//           incharge_name: res.data.name,
//           incharge: res.data
//         });
//       } else {
//         Alert.alert("Login Failed", res.data.message);
//       }
//     } catch (err) {
//       console.log("Login error:", err);
//       Alert.alert("Login Failed", "Server or network error");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Incharge Login</Text>

//       <TextInput
//         placeholder="Email"
//         style={styles.input}
//         autoCapitalize="none"
//         onChangeText={setEmail}
//         value={email}
//       />

//       <TextInput
//         placeholder="Password"
//         style={styles.input}
//         secureTextEntry
//         onChangeText={setPassword}
//         value={password}
//       />

//       <TouchableOpacity style={styles.btn} onPress={login}>
//         <Text style={styles.btnText}>Login</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center'
//   },
//   input: {
//     borderWidth: 1,
//     padding: 10,
//     marginBottom: 10,
//     borderRadius: 5
//   },
//   btn: {
//     backgroundColor: '#1976d2',
//     padding: 12,
//     alignItems: 'center',
//     borderRadius: 5
//   },
//   btnText: {
//     color: '#fff',
//     fontWeight: 'bold'
//   }
// });



import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground
} from 'react-native';
import axios from 'axios';

const BASE_URL = "http://192.168.1.8:5000";

export default function InchargeLogin({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {
      const res = await axios.post(`${BASE_URL}/incharge/login`, {
        email: email.trim(),
        password: password.trim()
      });

      console.log("Login response:", res.data);

      if (res.data.success) {
        Alert.alert("Login Success", `Welcome ${res.data.name}`);
        navigation.replace('InchargeDashboard', {
          incharge_id: res.data.incharge_id,
          incharge_name: res.data.name,
          incharge: res.data
        });
      } else {
        Alert.alert("Login Failed", res.data.message);
      }
    } catch (err) {
      console.log("Login error:", err);
      Alert.alert("Login Failed", "Server or network error");
    }
  };

  return (
    <ImageBackground
      // source={require('../images/bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.card}>
        <Text style={styles.title}>Incharge Login</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#999"
          style={styles.input}
          autoCapitalize="none"
          onChangeText={setEmail}
          value={email}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          style={styles.input}
          secureTextEntry
          onChangeText={setPassword}
          value={password}
        />

        <TouchableOpacity style={styles.btn} onPress={login}>
          <Text style={styles.btnText}>Login</Text>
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
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#161616',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  btn: {
    backgroundColor: '#383838',
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
