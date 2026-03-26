// import React, { useState } from 'react';
// import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';

// export default function AdminLogin({ navigation }) {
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
//       <TextInput placeholder="Username" style={styles.input} onChangeText={setUsername} />
//       <TextInput placeholder="Password" secureTextEntry={true} style={styles.input} onChangeText={setPassword} />
//       <Button title="Login" onPress={login} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: 'center', padding: 20 },
//   input: { borderWidth: 1, marginBottom: 10, padding: 10 },
// });
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  Alert, 
  TouchableOpacity,
  ImageBackground 
} from 'react-native';

export default function AdminLogin({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    if (username === 'admin' && password === 'admin') {
      navigation.navigate('AdminDashboard');
    } else {
      Alert.alert('Invalid Admin Credentials');
    }
  };

  return (
    <ImageBackground
      // source={require('../images/bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.card}>
        <Text style={styles.title}>Admin Login</Text>

        <TextInput
          placeholder="Username"
          placeholderTextColor="#999"
          style={styles.input}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry={true}
          style={styles.input}
          onChangeText={setPassword}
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
    textAlign: 'center',
    marginBottom: 25,
    color: '#161616',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  btn: {
    backgroundColor: '#161616',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
