// import React from 'react';
// import { View, Button, StyleSheet } from 'react-native';

// export default function HomeScreen({ navigation }) {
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

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: 'center', padding: 20 },
//   space: { height: 10 },
// });

















import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions,
  ImageBackground
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      // source={require('../images/bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>School Bus Tracker</Text>
        <Text style={styles.subtitle}>Select your role to continue</Text>
      </View>

      {/* Buttons Container */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.btn, styles.adminBtn]}
          onPress={() => navigation.navigate('AdminLogin')}
        >
          <Text style={styles.btnText}>Admin</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.inchargeBtn]}
          onPress={() => navigation.navigate('InchargeLogin')}
        >
          <Text style={styles.btnText}>Incharge</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.parentBtn]}
          onPress={() => navigation.navigate('ParentLogin')}
        >
          <Text style={styles.btnText}>Parents</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Safe Journey, Happy Parents</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#a4a4aa',
    justifyContent: 'center',
    padding: 30,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 15,
  },
  btn: {
    paddingVertical: 18,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  adminBtn: {
    backgroundColor: '#161616',
  },
  inchargeBtn: {
    backgroundColor: '#414040',
  },
  parentBtn: {
    backgroundColor: '#757474',
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },
  footer: {
    marginTop: 50,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
  },
});
