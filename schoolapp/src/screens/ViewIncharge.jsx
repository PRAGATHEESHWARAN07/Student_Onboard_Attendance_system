// // import React, { useEffect, useState } from 'react';
// // import { View, Text, FlatList, StyleSheet } from 'react-native';
// // import axios from 'axios';

// // const BASE_URL = "http://10.188.197.59:5000";

// // export default function ViewIncharge() {
// //   const [data, setData] = useState([]);

// //   useEffect(() => {
// //     axios.get(`${BASE_URL}/admin/view_incharge`)
// //       .then(res => setData(res.data));
// //   }, []);

// //   return (
// //     <FlatList
// //       data={data}
// //       keyExtractor={item => item.incharge_id.toString()}
// //       renderItem={({ item }) => (
// //         <View style={styles.card}>
// //           <Text>Name: {item.incharge_name}</Text>
// //           <Text>ID: {item.incharge_id_num}</Text>
// //           <Text>Email: {item.email}</Text>
// //           <Text>Mobile: {item.mobile_num}</Text>
// //           <Text>Description: {item.description}</Text>
// //         </View>
// //       )}
// //     />
// //   );
// // }

// // const styles = StyleSheet.create({
// //   card: {
// //     borderWidth: 1,
// //     margin: 10,
// //     padding: 10,
// //     borderRadius: 5,
// //   },
// // });




// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   StyleSheet,
//   TouchableOpacity,
//   Modal,
//   TextInput,
//   Alert,
// } from 'react-native';
// import axios from 'axios';

// const BASE_URL = "http://10.188.197.59:5000";

// export default function ViewIncharge() {
//   const [data, setData] = useState([]);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [selected, setSelected] = useState(null);

//   const loadData = () => {
//     axios.get(`${BASE_URL}/admin/view_incharge`)
//       .then(res => setData(res.data));
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   /* -------- DELETE -------- */
//   const deleteIncharge = (id) => {
//     Alert.alert("Confirm", "Delete this incharge?", [
//       { text: "Cancel" },
//       {
//         text: "Delete",
//         onPress: async () => {
//           await axios.delete(`${BASE_URL}/admin/delete_incharge/${id}`);
//           loadData();
//         }
//       }
//     ]);
//   };

//   /* -------- UPDATE -------- */
//   const updateIncharge = async () => {
//     await axios.put(
//       `${BASE_URL}/admin/update_incharge/${selected.incharge_id}`,
//       selected
//     );
//     setModalVisible(false);
//     loadData();
//   };

//   return (
//     <View style={{ flex: 1 }}>
//       <FlatList
//         data={data}
//         keyExtractor={item => item.incharge_id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Text>Name: {item.incharge_name}</Text>
//             <Text>ID No: {item.incharge_id_num}</Text>
//             <Text>Email: {item.email}</Text>
//             <Text>Mobile: {item.mobile_num}</Text>
//             <Text>Description: {item.description}</Text>

//             <View style={styles.row}>
//               <TouchableOpacity
//                 style={styles.editBtn}
//                 onPress={() => {
//                   setSelected(item);
//                   setModalVisible(true);
//                 }}
//               >
//                 <Text style={styles.btnText}>Edit</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 style={styles.deleteBtn}
//                 onPress={() => deleteIncharge(item.incharge_id)}
//               >
//                 <Text style={styles.btnText}>Delete</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />

//       {/* ---------- EDIT MODAL ---------- */}
//       <Modal visible={modalVisible} animationType="slide">
//         <View style={styles.modal}>
//           <Text style={styles.title}>Edit Incharge</Text>

//           <TextInput
//             style={styles.input}
//             value={selected?.incharge_name}
//             onChangeText={v => setSelected({ ...selected, incharge_name: v })}
//           />

//           <TextInput
//             style={styles.input}
//             value={selected?.email}
//             onChangeText={v => setSelected({ ...selected, email: v })}
//           />

//           <TextInput
//             style={styles.input}
//             value={selected?.mobile_num}
//             onChangeText={v => setSelected({ ...selected, mobile_num: v })}
//           />

//           <TextInput
//             style={styles.textArea}
//             multiline
//             value={selected?.description}
//             onChangeText={v => setSelected({ ...selected, description: v })}
//           />

//           <TouchableOpacity style={styles.saveBtn} onPress={updateIncharge}>
//             <Text style={styles.btnText}>Update</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.cancelBtn}
//             onPress={() => setModalVisible(false)}
//           >
//             <Text style={styles.btnText}>Cancel</Text>
//           </TouchableOpacity>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// /* ---------------- STYLES ---------------- */
// const styles = StyleSheet.create({
//   card: {
//     borderWidth: 1,
//     margin: 10,
//     padding: 10,
//     borderRadius: 5,
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 10,
//   },
//   editBtn: {
//     backgroundColor: '#1976d2',
//     padding: 8,
//     borderRadius: 5,
//   },
//   deleteBtn: {
//     backgroundColor: '#d32f2f',
//     padding: 8,
//     borderRadius: 5,
//   },
//   btnText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   modal: {
//     padding: 20,
//     flex: 1,
//     justifyContent: 'center',
//   },
//   input: {
//     borderWidth: 1,
//     marginBottom: 10,
//     padding: 10,
//   },
//   textArea: {
//     borderWidth: 1,
//     height: 80,
//     padding: 10,
//     marginBottom: 10,
//   },
//   saveBtn: {
//     backgroundColor: 'green',
//     padding: 10,
//     marginBottom: 10,
//     alignItems: 'center',
//   },
//   cancelBtn: {
//     backgroundColor: 'gray',
//     padding: 10,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 20,
//     marginBottom: 10,
//     fontWeight: 'bold',
//   },
// });

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import axios from 'axios';

const BASE_URL = "http://192.168.1.8:5000";

export default function ViewIncharge() {
  const [data, setData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState(null);

  const loadData = () => {
    axios.get(`${BASE_URL}/admin/view_incharge`)
      .then(res => setData(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  /* -------- DELETE -------- */
  const deleteIncharge = (id) => {
    Alert.alert("Confirm", "Delete this incharge?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          await axios.delete(`${BASE_URL}/admin/delete_incharge/${id}`);
          loadData();
        }
      }
    ]);
  };

  /* -------- UPDATE -------- */
  const updateIncharge = async () => {
    try {
      await axios.put(
        `${BASE_URL}/admin/update_incharge/${selected.incharge_id}`,
        selected
      );
      setModalVisible(false);
      loadData();
    } catch {
      Alert.alert("Update failed (duplicate email / ID?)");
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        keyExtractor={item => item.incharge_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>Name: {item.incharge_name}</Text>
            <Text>ID No: {item.incharge_id_num}</Text>
            <Text>Email: {item.email}</Text>
            <Text>Mobile: {item.mobile_num}</Text>
            <Text>Password: {item.password}</Text>
            <Text>Description: {item.description}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => {
                  setSelected({ ...item });
                  setModalVisible(true);
                }}
              >
                <Text style={styles.btnText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteIncharge(item.incharge_id)}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* ---------- EDIT MODAL ---------- */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.title}>Edit Incharge</Text>

          <TextInput
            style={styles.input}
            placeholder="Name"
            value={selected?.incharge_name}
            onChangeText={v => setSelected({ ...selected, incharge_name: v })}
          />

          <TextInput
            style={styles.input}
            placeholder="Incharge ID Number"
            value={selected?.incharge_id_num}
            onChangeText={v => setSelected({ ...selected, incharge_id_num: v })}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={selected?.email}
            onChangeText={v => setSelected({ ...selected, email: v })}
          />

          <TextInput
            style={styles.input}
            placeholder="Mobile"
            value={selected?.mobile_num}
            onChangeText={v => setSelected({ ...selected, mobile_num: v })}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry={true}
            value={selected?.password}
            onChangeText={v => setSelected({ ...selected, password: v })}
          />

          <TextInput
            style={styles.textArea}
            placeholder="Description"
            multiline
            value={selected?.description}
            onChangeText={v => setSelected({ ...selected, description: v })}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={updateIncharge}>
            <Text style={styles.btnText}>Update</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.btnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    margin: 10,
    padding: 10,
    borderRadius: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  editBtn: {
    backgroundColor: '#1976d2',
    padding: 8,
    borderRadius: 5,
  },
  deleteBtn: {
    backgroundColor: '#d32f2f',
    padding: 8,
    borderRadius: 5,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  modal: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
  },
  textArea: {
    borderWidth: 1,
    height: 80,
    padding: 10,
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: 'green',
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: 'gray',
    padding: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: 'bold',
  },
});
