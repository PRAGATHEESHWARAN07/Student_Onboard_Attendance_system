import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const BASE_URL = "http://192.168.1.8:5000";

export default function AddIncharge() {
  const [form, setForm] = useState({
    incharge_name: '',
    incharge_id_num: '',
    email: '',
    mobile_num: '',
    password: '',
    description: '',
  });

  const submit = async () => {
    try {
      await axios.post(`${BASE_URL}/admin/add_incharge`, form);
      Alert.alert("Incharge Added Successfully");
    } catch {
      Alert.alert("Error Adding Incharge");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Incharge Name" style={styles.input} onChangeText={v => setForm({...form, incharge_name:v})}/>
      <TextInput placeholder="Incharge ID Number" style={styles.input} onChangeText={v => setForm({...form, incharge_id_num:v})}/>
      <TextInput placeholder="Email" style={styles.input} onChangeText={v => setForm({...form, email:v})}/>
      <TextInput placeholder="Mobile Number" style={styles.input} onChangeText={v => setForm({...form, mobile_num:v})}/>
      <TextInput placeholder="Password" secureTextEntry={true} style={styles.input} onChangeText={v => setForm({...form, password:v})}/>
      <TextInput placeholder="Description" multiline style={styles.textArea} onChangeText={v => setForm({...form, description:v})}/>
      <Button title="Add Incharge" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10 },
  textArea: { borderWidth: 1, height: 80, padding: 10, marginBottom: 10 },
});
