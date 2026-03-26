import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  StyleSheet, 
  ActivityIndicator,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

const BASE_URL = "http://192.168.1.8:5000";

export default function InchargeViewStd() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/incharge/students`);
      if (response.data.success) {
        setStudents(response.data.students);
      } else {
        Alert.alert("Error", "Failed to load students");
      }
    } catch (error) {
      console.log("Error fetching students:", error);
      Alert.alert("Error", "Unable to fetch students from server");
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.photo_url ? (
        <Image
          source={{ uri: item.photo_url }}
          style={styles.photo}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text>No Image</Text>
        </View>
      )}
      <Text style={styles.name}>{item.student_name}</Text>
      <Text>ID: {item.student_id_number}</Text>
      <Text>Email: {item.email}</Text>
      <Text>Mobile: {item.mobile}</Text>
      <Text>Location: {item.location}</Text>
      {item.description ? <Text>Description: {item.description}</Text> : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>All Students</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#1976d2" />
      ) : students.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>No students found</Text>
      ) : (
        <FlatList
          data={students}
          keyExtractor={(item) => item.student_id?.toString() || Math.random().toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  card: { 
    backgroundColor: '#f1f1f1', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 10, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  photo: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  noPhoto: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#ccc' },
  name: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
});
