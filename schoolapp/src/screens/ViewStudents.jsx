// // import React, { useEffect, useState } from 'react';
// // import { View, Text, FlatList, StyleSheet, Image, ActivityIndicator } from 'react-native';
// // import axios from 'axios';

// // const BASE_URL = "http://10.188.197.59:5000";

// // export default function ViewStudents() {
// //   const [students, setStudents] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const fetchStudents = async () => {
// //       try {
// //         const res = await axios.get(`${BASE_URL}/students`);
// //         if (res.data.success) {
// //           setStudents(res.data.students);
// //         }
// //       } catch (err) {
// //         console.log("Error fetching students:", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchStudents();
// //   }, []);

// //   const renderItem = ({ item }) => (
// //     <View style={styles.card}>
// //       {item.photo_url ? (
// //         <Image
// //           source={{ uri: item.photo_url }}
// //           style={styles.photo}
// //           resizeMode="cover"
// //         />
// //       ) : (
// //         <View style={[styles.photo, styles.noPhoto]}>
// //           <Text>No Image</Text>
// //         </View>
// //       )}
// //       <Text style={styles.name}>{item.student_name}</Text>
// //       <Text>ID: {item.student_id_number}</Text>
// //       <Text>Email: {item.email}</Text>
// //       <Text>Mobile: {item.mobile}</Text>
// //       <Text>Location: {item.location}</Text>
// //       {item.description ? <Text>Description: {item.description}</Text> : null}
// //     </View>
// //   );

// //   return (
// //     <View style={styles.container}>
// //       {loading ? (
// //         <ActivityIndicator size="large" color="#1976d2" />
// //       ) : (
// //         <FlatList
// //           data={students}
// //           keyExtractor={item => item.student_id.toString()}
// //           renderItem={renderItem}
// //           contentContainerStyle={{ paddingBottom: 20 }}
// //         />
// //       )}
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, padding: 10, backgroundColor: '#fff' },
// //   card: {
// //     borderWidth: 1,
// //     borderRadius: 8,
// //     padding: 15,
// //     marginBottom: 10,
// //     alignItems: 'center',
// //     borderColor: '#ddd'
// //   },
// //   photo: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
// //   noPhoto: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#ccc' },
// //   name: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 }
// // });


// import React, { useEffect, useState } from 'react';
// import { 
//   View, Text, FlatList, Image, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, Modal, TextInput, ScrollView 
// } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';
// import axios from 'axios';

// const BASE_URL = "http://192.168.1.8:5000";

// export default function AdminViewStudents() {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editModalVisible, setEditModalVisible] = useState(false);
//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [photo, setPhoto] = useState(null);

//   // Fetch students
//   const fetchStudents = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`${BASE_URL}/students`);
//       if (res.data.success) setStudents(res.data.students);
//     } catch (err) {
//       console.log("Error fetching students:", err);
//       Alert.alert("Error", "Unable to fetch students");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchStudents(); }, []);

//   // Delete student
//   const deleteStudent = (id) => {
//     Alert.alert(
//       "Confirm Delete",
//       "Are you sure you want to delete this student?",
//       [
//         { text: "Cancel", style: "cancel" },
//         { text: "Delete", style: "destructive", onPress: async () => {
//           try {
//             await axios.delete(`${BASE_URL}/student/delete/${id}`);
//             Alert.alert("Deleted", "Student deleted successfully");
//             fetchStudents();
//           } catch (err) {
//             console.log(err);
//             Alert.alert("Error", "Failed to delete student");
//           }
//         }}
//       ]
//     );
//   };

//   // Open edit modal
//   const openEditModal = (student) => {
//     setSelectedStudent({ ...student }); // copy values
//     setPhoto(null);
//     setEditModalVisible(true);
//   };

//   // Pick new photo
//   const pickPhoto = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       allowsEditing: true,
//       base64: false
//     });

//     if (!result.canceled && result.assets[0]) {
//       setPhoto(result.assets[0]);
//     }
//   };

//   // Update student
//   const updateStudent = async () => {
//     try {
//       const formData = new FormData();
//       formData.append("student_name", selectedStudent.student_name);
//       formData.append("email", selectedStudent.email);
//       formData.append("mobile", selectedStudent.mobile);
//       formData.append("location", selectedStudent.location);
//       formData.append("description", selectedStudent.description || "");

//       if (photo) {
//         formData.append("photo", {
//           uri: photo.uri,
//           type: "image/jpeg",
//           name: "student.jpg"
//         });
//       }

//       await axios.post(`${BASE_URL}/student/update/${selectedStudent.student_id}`, formData, {
//         headers: { "Content-Type": "multipart/form-data" }
//       });

//       Alert.alert("Success", "Student updated successfully");
//       setEditModalVisible(false);
//       fetchStudents();
//     } catch (err) {
//       console.log(err);
//       Alert.alert("Error", "Failed to update student");
//     }
//   };

//   // Render student card
//   const renderItem = ({ item }) => (
//     <View style={styles.card}>
//       {item.photo_url ? (
//         <Image source={{ uri: item.photo_url }} style={styles.photo} />
//       ) : (
//         <View style={[styles.photo, styles.noPhoto]}><Text>No Image</Text></View>
//       )}
//       <Text style={styles.name}>{item.student_name}</Text>
//       <Text>ID: {item.student_id_number}</Text>
//       <Text>Email: {item.email}</Text>
//       <Text>Mobile: {item.mobile}</Text>
//       <Text>Location: {item.location}</Text>
//       {item.description ? <Text>Description: {item.description}</Text> : null}

//       <View style={styles.actions}>
//         <TouchableOpacity style={styles.btnEdit} onPress={() => openEditModal(item)}>
//           <Text style={styles.btnText}>Edit</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.btnDelete} onPress={() => deleteStudent(item.student_id)}>
//           <Text style={styles.btnText}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       {loading ? <ActivityIndicator size="large" color="#1976d2" /> : (
//         <FlatList
//           data={students}
//           keyExtractor={item => item.student_id.toString()}
//           renderItem={renderItem}
//           contentContainerStyle={{ paddingBottom: 20 }}
//         />
//       )}

//       {/* Edit Modal */}
//       <Modal visible={editModalVisible} animationType="slide">
//         <ScrollView contentContainerStyle={styles.modalContainer}>
//           <Text style={styles.modalTitle}>Edit Student</Text>

//           {selectedStudent?.photo_url || photo ? (
//             <Image 
//               source={{ uri: photo?.uri || selectedStudent.photo_url }} 
//               style={styles.photoLarge} 
//             />
//           ) : (
//             <View style={[styles.photoLarge, styles.noPhoto]}>
//               <Text>No Image</Text>
//             </View>
//           )}

//           <TouchableOpacity style={styles.photoBtn} onPress={pickPhoto}>
//             <Text style={styles.btnText}>Change Photo</Text>
//           </TouchableOpacity>

//           <TextInput
//             style={styles.input}
//             placeholder="Name"
//             value={selectedStudent?.student_name}
//             onChangeText={text => setSelectedStudent({...selectedStudent, student_name: text})}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Email"
//             value={selectedStudent?.email}
//             onChangeText={text => setSelectedStudent({...selectedStudent, email: text})}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Mobile"
//             value={selectedStudent?.mobile}
//             onChangeText={text => setSelectedStudent({...selectedStudent, mobile: text})}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Location"
//             value={selectedStudent?.location}
//             onChangeText={text => setSelectedStudent({...selectedStudent, location: text})}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Description"
//             value={selectedStudent?.description}
//             onChangeText={text => setSelectedStudent({...selectedStudent, description: text})}
//           />

//           <View style={{ flexDirection: 'row', marginTop: 10 }}>
//             <TouchableOpacity style={styles.btnEdit} onPress={updateStudent}>
//               <Text style={styles.btnText}>Save</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.btnDelete} onPress={() => setEditModalVisible(false)}>
//               <Text style={styles.btnText}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 10, backgroundColor: '#fff' },
//   card: { borderWidth: 1, borderRadius: 8, padding: 15, marginBottom: 10, alignItems: 'center', borderColor: '#ddd' },
//   photo: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
//   photoLarge: { width: 150, height: 150, borderRadius: 75, marginBottom: 10, alignSelf: 'center' },
//   noPhoto: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#ccc' },
//   name: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
//   actions: { flexDirection: 'row', marginTop: 10 },
//   btnEdit: { backgroundColor: '#1976d2', padding: 10, borderRadius: 5, marginRight: 10 },
//   btnDelete: { backgroundColor: '#d32f2f', padding: 10, borderRadius: 5 },
//   btnText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
//   modalContainer: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
//   modalTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
//   input: { borderWidth: 1, borderRadius: 5, padding: 10, marginBottom: 10 }
// });








import React, { useEffect, useState } from 'react';
import { 
  View, Text, FlatList, Image, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, Modal, TextInput, ScrollView 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

const BASE_URL = "http://192.168.1.8:5000";

export default function AdminViewStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [photo, setPhoto] = useState(null);

  // Fetch students
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/students`);
      if (res.data.success) setStudents(res.data.students);
    } catch (err) {
      console.log("Error fetching students:", err);
      Alert.alert("Error", "Unable to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  // Delete student
  const deleteStudent = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this student?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: async () => {
          try {
            await axios.delete(`${BASE_URL}/student/delete/${id}`);
            Alert.alert("Deleted", "Student deleted successfully");
            fetchStudents();
          } catch (err) {
            console.log(err);
            Alert.alert("Error", "Failed to delete student");
          }
        }}
      ]
    );
  };

  // Open edit modal
  const openEditModal = (student) => {
    setSelectedStudent({ ...student }); // copy values
    setPhoto(null);
    setEditModalVisible(true);
  };

  // Pick new photo
  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      base64: false
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0]);
    }
  };

  // Update student
  const updateStudent = async () => {
    try {
      const formData = new FormData();
      formData.append("student_name", selectedStudent.student_name);
      formData.append("student_id_number", selectedStudent.student_id_number);
      formData.append("email", selectedStudent.email);
      formData.append("mobile", selectedStudent.mobile);
      formData.append("location", selectedStudent.location);
      formData.append("description", selectedStudent.description || "");

      if (photo) {
        formData.append("photo", {
          uri: photo.uri,
          type: "image/jpeg",
          name: "student.jpg"
        });
      }

      const response = await axios.post(`${BASE_URL}/student/update/${selectedStudent.student_id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.data.success) {
        Alert.alert("Success", "Student updated successfully");
        setEditModalVisible(false);
        fetchStudents();
      } else {
        Alert.alert("Error", response.data.error || "Failed to update student");
      }
    } catch (err) {
      console.log("[v0] Update error:", err.response?.data || err.message);
      Alert.alert("Error", err.response?.data?.error || "Failed to update student");
    }
  };

  // Render student card
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.photo_url ? (
        <Image source={{ uri: item.photo_url }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}><Text>No Image</Text></View>
      )}
      <Text style={styles.name}>{item.student_name}</Text>
      <Text>ID: {item.student_id_number}</Text>
      <Text>Email: {item.email}</Text>
      <Text>Mobile: {item.mobile}</Text>
      <Text>Location: {item.location}</Text>
      {item.description ? <Text>Description: {item.description}</Text> : null}

      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnEdit} onPress={() => openEditModal(item)}>
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDelete} onPress={() => deleteStudent(item.student_id)}>
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" color="#1976d2" /> : (
        <FlatList
          data={students}
          keyExtractor={item => item.student_id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      {/* Edit Modal */}
      <Modal visible={editModalVisible} animationType="slide">
        <ScrollView contentContainerStyle={styles.modalContainer}>
          <Text style={styles.modalTitle}>Edit Student</Text>

          {selectedStudent?.photo_url || photo ? (
            <Image 
              source={{ uri: photo?.uri || selectedStudent?.photo_url }} 
              style={styles.photoLarge} 
            />
          ) : (
            <View style={[styles.photoLarge, styles.noPhoto]}>
              <Text>No Image</Text>
            </View>
          )}

          <TouchableOpacity style={styles.photoBtn} onPress={pickPhoto}>
            <Text style={styles.btnText}>Change Photo</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Name"
            value={selectedStudent?.student_name || ""}
            onChangeText={text => setSelectedStudent({...selectedStudent, student_name: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="ID Number"
            value={selectedStudent?.student_id_number || ""}
            onChangeText={text => setSelectedStudent({...selectedStudent, student_id_number: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={selectedStudent?.email || ""}
            onChangeText={text => setSelectedStudent({...selectedStudent, email: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="Mobile"
            value={selectedStudent?.mobile || ""}
            onChangeText={text => setSelectedStudent({...selectedStudent, mobile: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="Location"
            value={selectedStudent?.location || ""}
            onChangeText={text => setSelectedStudent({...selectedStudent, location: text})}
          />
          <TextInput
            style={styles.input}
            placeholder="Description"
            value={selectedStudent?.description || ""}
            onChangeText={text => setSelectedStudent({...selectedStudent, description: text})}
          />

          <View style={{ flexDirection: 'row', marginTop: 10 }}>
            <TouchableOpacity style={styles.btnEdit} onPress={updateStudent}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnDelete} onPress={() => setEditModalVisible(false)}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  card: { borderWidth: 1, borderRadius: 8, padding: 15, marginBottom: 10, alignItems: 'center', borderColor: '#ddd' },
  photo: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  photoLarge: { width: 150, height: 150, borderRadius: 75, marginBottom: 10, alignSelf: 'center' },
  noPhoto: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#ccc' },
  name: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  actions: { flexDirection: 'row', marginTop: 10 },
  btnEdit: { backgroundColor: '#1976d2', padding: 10, borderRadius: 5, marginRight: 10 },
  btnDelete: { backgroundColor: '#d32f2f', padding: 10, borderRadius: 5 },
  btnText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  photoBtn: { backgroundColor: '#1976d2', padding: 10, borderRadius: 5, marginBottom: 15 },
  modalContainer: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  input: { borderWidth: 1, borderRadius: 5, padding: 10, marginBottom: 10, borderColor: '#ccc' }
});