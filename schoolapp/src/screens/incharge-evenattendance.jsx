// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Button,
//   Image,
//   Alert,
//   ScrollView,
//   Platform,
//   ActivityIndicator,
// } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import * as ImagePicker from "expo-image-picker";

// // Replace YOUR_COMPUTER_IP with your actual IP address
// const BASE_URL = "http://192.168.1.8:5000";

// export default function InchargeEvenAttendance({ route }) {
//   const { incharge_id } = route.params;

//   const [students, setStudents] = useState([]);
//   const [selectedStudent, setSelectedStudent] = useState("");
//   const [studentDetails, setStudentDetails] = useState(null);
//   const [image, setImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Fetch students on mount
//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const response = await fetch(`${BASE_URL}/incharge/students`);
//         const data = await response.json();
//         if (data.success) {
//           setStudents(data.students);
//         } else {
//           Alert.alert("Error", "Failed to fetch students");
//         }
//       } catch (err) {
//         console.log("Error fetching students:", err);
//         Alert.alert("Network Error", "Cannot fetch students. Check backend.");
//       }
//     };
//     fetchStudents();
//   }, []);

//   // Capture image from camera
//   const pickImage = async () => {
//     try {
//       const { status } = await ImagePicker.requestCameraPermissionsAsync();
//       if (status !== "granted") {
//         return Alert.alert(
//           "Permission Denied",
//           "Camera access is required to capture attendance."
//         );
//       }

//       const result = await ImagePicker.launchCameraAsync({
//         allowsEditing: false,
//         quality: 0.7,
//       });

//       if (result.canceled) {
//         return Alert.alert("Cancelled", "Image capture cancelled");
//       }

//       let uri = result.assets[0].uri;
//       if (Platform.OS === "android" && !uri.startsWith("file://")) {
//         uri = "file://" + uri;
//       }

//       console.log("Captured image URI:", uri);
//       setImage(uri);
//     } catch (err) {
//       console.log("Image capture error:", err);
//       Alert.alert("Error", "Failed to capture image");
//     }
//   };

//   // Pick image from gallery
//   const pickImageFromGallery = async () => {
//     try {
//       const result = await ImagePicker.launchImageLibraryAsync({
//         allowsEditing: false,
//         quality: 0.7,
//       });

//       if (!result.canceled) {
//         let uri = result.assets[0].uri;
//         if (Platform.OS === "android" && !uri.startsWith("file://")) {
//           uri = "file://" + uri;
//         }
//         setImage(uri);
//       }
//     } catch (err) {
//       console.log("Gallery pick error:", err);
//       Alert.alert("Error", "Failed to select image");
//     }
//   };

//   // Handle student selection
//   const handleStudentChange = (studentId) => {
//     setSelectedStudent(studentId);
//     setStudentDetails(
//       students.find((s) => s.student_id === studentId) || null
//     );
//   };

//   // Submit evening attendance
//   const submitEvenAttendance = async () => {
//     if (!selectedStudent) return Alert.alert("Error", "Select a student");
//     if (!image) return Alert.alert("Error", "Capture an image first");

//     setLoading(true);

//     try {
//       const filename = image.split("/").pop() || "photo.jpg";
//       const match = /\.(\w+)$/.exec(filename);
//       const type = match ? `image/${match[1]}` : "image/jpeg";

//       const formData = new FormData();
//       formData.append("incharge_id", String(incharge_id));
//       formData.append("student_id", String(selectedStudent));
//       formData.append("image", { uri: image, name: filename, type: type });

//       const response = await fetch(`${BASE_URL}/incharge/evening-attendance/add`, {
//         method: "POST",
//         body: formData,
//       });

//       const contentType = response.headers.get("content-type");
//       if (!contentType || !contentType.includes("application/json")) {
//         const text = await response.text();
//         console.log("Non-JSON response:", text);
//         Alert.alert("Server Error", "Server returned an error. Check Flask console.");
//         return;
//       }

//       const result = await response.json();

//       if (result.success) {
//         Alert.alert(
//           result.attendance_status === "present" ? "Success" : "Verification Pending",
//           result.message || `Status: ${result.attendance_status}`
//         );
//         setSelectedStudent("");
//         setStudentDetails(null);
//         setImage(null);
//       } else {
//         Alert.alert("Error", result.message || result.error || "Failed");
//       }
//     } catch (err) {
//       console.log("Error:", err);
//       Alert.alert("Error", "Check backend or network. Error: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Mark Evening Attendance</Text>

//       <Text style={styles.label}>Select Student:</Text>
//       <View style={styles.pickerContainer}>
//         <Picker
//           selectedValue={selectedStudent}
//           onValueChange={handleStudentChange}
//         >
//           <Picker.Item label="-- Select Student --" value="" />
//           {students.map((s) => (
//             <Picker.Item
//               key={s.student_id}
//               label={`${s.student_name} (${s.student_id_number || "N/A"})`}
//               value={s.student_id}
//             />
//           ))}
//         </Picker>
//       </View>

//       {studentDetails && (
//         <View style={styles.detailsContainer}>
//           {studentDetails.photo_url && (
//             <Image
//               source={{ uri: studentDetails.photo_url }}
//               style={styles.photo}
//             />
//           )}
//           <Text>Name: {studentDetails.student_name}</Text>
//           <Text>ID: {studentDetails.student_id_number}</Text>
//           <Text>Email: {studentDetails.email}</Text>
//           <Text>Mobile: {studentDetails.mobile}</Text>
//           <Text>Location: {studentDetails.location}</Text>
//           <Text>Description: {studentDetails.description}</Text>
//         </View>
//       )}

//       <View style={{ marginBottom: 10 }}>
//         <Button title="Capture Image" onPress={pickImage} />
//       </View>

//       <View style={{ marginBottom: 10 }}>
//         <Button title="Pick from Gallery" onPress={pickImageFromGallery} />
//       </View>

//       {image && (
//         <View style={{ alignItems: "center", marginVertical: 10 }}>
//           <Text style={{ marginBottom: 5 }}>Selected Image:</Text>
//           <Image source={{ uri: image }} style={styles.imagePreview} />
//         </View>
//       )}

//       <View style={{ marginTop: 20 }}>
//         {loading ? (
//           <ActivityIndicator size="large" color="#1976d2" />
//         ) : (
//           <Button
//             title="Submit Evening Attendance"
//             onPress={submitEvenAttendance}
//             color="#1976d2"
//           />
//         )}
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     padding: 20,
//     backgroundColor: "#f5f5f5",
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 20,
//     textAlign: "center",
//   },
//   label: { marginBottom: 5, fontWeight: "600" },
//   pickerContainer: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     marginBottom: 20,
//     backgroundColor: "#fff",
//   },
//   detailsContainer: {
//     marginBottom: 20,
//     padding: 10,
//     backgroundColor: "#e6f2ff",
//     borderRadius: 6,
//   },
//   photo: { width: 100, height: 100, marginBottom: 10, borderRadius: 50 },
//   imagePreview: { width: 200, height: 200, borderRadius: 6 },
// });




import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  Image,
  Alert,
  ScrollView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

// Replace YOUR_COMPUTER_IP with your actual IP address
const BASE_URL = "http://192.168.1.8:5000";

export default function InchargeEvenAttendance({ route }) {
  const { incharge_id } = route.params;

  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [studentDetails, setStudentDetails] = useState(null);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(null);

  // Fetch students + get location on mount
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch(`${BASE_URL}/incharge/students`);
        const data = await response.json();
        if (data.success) {
          setStudents(data.students);
        } else {
          Alert.alert("Error", "Failed to fetch students");
        }
      } catch (err) {
        console.log("Error fetching students:", err);
        Alert.alert("Network Error", "Cannot fetch students. Check backend.");
      }
    };

    const getCurrentLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location permission is required");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      console.log("Location:", loc.coords.latitude, loc.coords.longitude);
    };

    fetchStudents();
    getCurrentLocation();
  }, []);

  // Capture image from camera
  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        return Alert.alert(
          "Permission Denied",
          "Camera access is required to capture attendance."
        );
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        quality: 0.7,
      });

      if (result.canceled) {
        return Alert.alert("Cancelled", "Image capture cancelled");
      }

      let uri = result.assets[0].uri;
      if (Platform.OS === "android" && !uri.startsWith("file://")) {
        uri = "file://" + uri;
      }

      console.log("Captured image URI:", uri);
      setImage(uri);
    } catch (err) {
      console.log("Image capture error:", err);
      Alert.alert("Error", "Failed to capture image");
    }
  };

  // Pick image from gallery
  const pickImageFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: false,
        quality: 0.7,
      });

      if (!result.canceled) {
        let uri = result.assets[0].uri;
        if (Platform.OS === "android" && !uri.startsWith("file://")) {
          uri = "file://" + uri;
        }
        setImage(uri);
      }
    } catch (err) {
      console.log("Gallery pick error:", err);
      Alert.alert("Error", "Failed to select image");
    }
  };

  // Handle student selection
  const handleStudentChange = (studentId) => {
    setSelectedStudent(studentId);
    setStudentDetails(
      students.find((s) => s.student_id === studentId) || null
    );
  };

  // Submit evening attendance
  const submitEvenAttendance = async () => {
    if (!selectedStudent) return Alert.alert("Error", "Select a student");
    if (!image) return Alert.alert("Error", "Capture an image first");
    if (!location) return Alert.alert("Error", "Location not available");

    setLoading(true);

    try {
      const filename = image.split("/").pop() || "photo.jpg";
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : "image/jpeg";

      const formData = new FormData();
      formData.append("incharge_id", String(incharge_id));
      formData.append("student_id", String(selectedStudent));
      formData.append("latitude", String(location.latitude));
      formData.append("longitude", String(location.longitude));
      formData.append("image", { uri: image, name: filename, type: type });

      const response = await fetch(
        `${BASE_URL}/incharge/evening-attendance/add`,
        {
          method: "POST",
          body: formData,
        }
      );

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        console.log("Non-JSON response:", text);
        Alert.alert(
          "Server Error",
          "Server returned an error. Check Flask console."
        );
        return;
      }

      const result = await response.json();

      if (result.success) {
        Alert.alert(
          result.attendance_status === "present"
            ? "Success"
            : "Verification Pending",
          result.message || `Status: ${result.attendance_status}`
        );
        setSelectedStudent("");
        setStudentDetails(null);
        setImage(null);
      } else {
        Alert.alert("Error", result.message || result.error || "Failed");
      }
    } catch (err) {
      console.log("Error:", err);
      Alert.alert("Error", "Check backend or network. Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Mark Evening Attendance</Text>

      <Text style={styles.label}>Select Student:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedStudent}
          onValueChange={handleStudentChange}
        >
          <Picker.Item label="-- Select Student --" value="" />
          {students.map((s) => (
            <Picker.Item
              key={s.student_id}
              label={`${s.student_name} (${s.student_id_number || "N/A"})`}
              value={s.student_id}
            />
          ))}
        </Picker>
      </View>

      {studentDetails && (
        <View style={styles.detailsContainer}>
          {studentDetails.photo_url && (
            <Image
              source={{ uri: studentDetails.photo_url }}
              style={styles.photo}
            />
          )}
          <Text>Name: {studentDetails.student_name}</Text>
          <Text>ID: {studentDetails.student_id_number}</Text>
          <Text>Email: {studentDetails.email}</Text>
          <Text>Mobile: {studentDetails.mobile}</Text>
          <Text>Location: {studentDetails.location}</Text>
          <Text>Description: {studentDetails.description}</Text>
        </View>
      )}

      <View style={{ marginBottom: 10 }}>
        <Button title="Capture Image" onPress={pickImage} />
      </View>

      <View style={{ marginBottom: 10 }}>
        <Button title="Pick from Gallery" onPress={pickImageFromGallery} />
      </View>

      {image && (
        <View style={{ alignItems: "center", marginVertical: 10 }}>
          <Text style={{ marginBottom: 5 }}>Selected Image:</Text>
          <Image source={{ uri: image }} style={styles.imagePreview} />
        </View>
      )}

      <View style={{ marginTop: 20 }}>
        {loading ? (
          <ActivityIndicator size="large" color="#1976d2" />
        ) : (
          <Button
            title="Submit Evening Attendance"
            onPress={submitEvenAttendance}
            color="#1976d2"
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  label: { marginBottom: 5, fontWeight: "600" },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  detailsContainer: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: "#e6f2ff",
    borderRadius: 6,
  },
  photo: { width: 100, height: 100, marginBottom: 10, borderRadius: 50 },
  imagePreview: { width: 200, height: 200, borderRadius: 6 },
});
