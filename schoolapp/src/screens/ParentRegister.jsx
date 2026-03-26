import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const BASE_URL = "http://192.168.1.8:5000";

export default function ParentRegister() {
  const [form, setForm] = useState({
    username: '',
    student_id: '',
    email: '',
    mobile: '',
    password: '',
  });

  const register = async () => {
    try {
      await axios.post(`${BASE_URL}/parent/register`, form);
      Alert.alert('Registered Successfully');
    } catch {
      Alert.alert('Registration Failed');
    }
  };

  return (
    <View style={styles.container}>
      {Object.keys(form).map((key) => (
        <TextInput
          key={key}
          placeholder={key.replace('_', ' ').toUpperCase()}
          secureTextEntry={key === 'password'}
          style={styles.input}
          onChangeText={(v) => setForm({ ...form, [key]: v })}
        />
      ))}
      <Button title="Register" onPress={register} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10 },
});
