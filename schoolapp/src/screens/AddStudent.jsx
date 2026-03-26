import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const BASE_URL = "http://192.168.1.8:5000";

export default function AddStudent() {
  const [form, setForm] = useState({});
  const [photo, setPhoto] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0]);
    }
  };

  const submit = async () => {
    if (!photo) {
      Alert.alert("Error", "Photo required");
      return;
    }

    // Generate a unique filename using timestamp and random string
    const uniqueId = Date.now() + "_" + Math.random().toString(36).substring(2, 8);
    const uniqueFilename = `student_${uniqueId}.jpg`;

    const data = new FormData();
    Object.keys(form).forEach(key => data.append(key, form[key]));
    data.append("photo", {
      uri: photo.uri,
      type: "image/jpeg",
      name: uniqueFilename,  // UNIQUE filename for each student
    });

    try {
      // Use fetch instead of axios for better FormData handling
      const response = await fetch(`${BASE_URL}/student/add`, {
        method: "POST",
        body: data,
        // Do NOT set Content-Type header - let fetch handle it
      });

      const res = await response.json();

      if (res.success) {
        Alert.alert("Success", res.message);
        setForm({});
        setPhoto(null);
      } else {
        Alert.alert("Error", res.message || "Failed to add student");
      }
    } catch (e) {
      console.log("Error:", e);
      Alert.alert("Error", "Failed to add student");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Student</Text>

      {[
        "student_name",
        "student_id_number",
        "email",
        "mobile",
        "password",
        "location",
        "description"
      ].map(field => (
        <TextInput
          key={field}
          placeholder={field.replace("_", " ")}
          style={styles.input}
          onChangeText={v => setForm({ ...form, [field]: v })}
          value={form[field] || ""}
        />
      ))}

      <TouchableOpacity style={styles.btn} onPress={pickImage}>
        <Text style={styles.btnText}>Capture Photo</Text>
      </TouchableOpacity>

      {photo && <Image source={{ uri: photo.uri }} style={styles.image} />}

      <TouchableOpacity style={styles.btn} onPress={submit}>
        <Text style={styles.btnText}>Save Student</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 8, borderRadius: 5 },
  btn: { backgroundColor: '#1976d2', padding: 12, marginVertical: 8, borderRadius: 5 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  image: { width: 100, height: 100, alignSelf: 'center', margin: 10, borderRadius: 8 },
});