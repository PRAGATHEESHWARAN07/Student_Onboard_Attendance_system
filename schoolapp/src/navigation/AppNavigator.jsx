// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';

// /* -------- SCREENS -------- */
// import HomeScreen from '../screens/HomeScreen';

// import AdminLogin from '../screens/AdminLogin';
// import AdminDashboard from '../screens/AdminDashboard';
// import AddStudent from '../screens/AddStudent';
// import ViewStudents from '../screens/ViewStudents';

// import InchargeLogin from '../screens/InchargeLogin';
// import InchargeDashboard from '../screens/InchargeDashboard';
// import InchargeViewStd from '../screens/InchargeViewStd';
// import InchargeAttendance from '../screens/InchargeAttendance';

// import ParentLogin from '../screens/ParentLogin';
// import ParentRegister from '../screens/ParentRegister';

// const Stack = createStackNavigator();

// export default function AppNavigator() {
//   return (
//     <Stack.Navigator
//       initialRouteName="Home"
//       screenOptions={{ headerShown: false }}
//     >
//       {/* HOME */}
//       <Stack.Screen name="Home" component={HomeScreen} />

//       {/* ADMIN */}
//       <Stack.Screen name="AdminLogin" component={AdminLogin} />
//       <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
//       <Stack.Screen name="AddStudent" component={AddStudent} />
//       <Stack.Screen name="ViewStudents" component={ViewStudents} />

//       {/* INCHARGE */}
//       <Stack.Screen name="InchargeLogin" component={InchargeLogin} />
//       <Stack.Screen name="InchargeDashboard" component={InchargeDashboard} />
//       <Stack.Screen name="InchargeViewStd" component={InchargeViewStd} />
//       <Stack.Screen name="InchargeAttendance" component={InchargeAttendance} />
      

//       {/* PARENT */}
//       <Stack.Screen name="ParentLogin" component={ParentLogin} />
//       <Stack.Screen name="ParentRegister" component={ParentRegister} />
//     </Stack.Navigator>
//   );
// }



import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

/* -------- SCREENS -------- */
import HomeScreen from '../screens/HomeScreen';

/* ADMIN */
import AdminLogin from '../screens/AdminLogin';
import AdminDashboard from '../screens/AdminDashboard';
import AddStudent from '../screens/AddStudent';
import ViewStudents from '../screens/ViewStudents';
import ShareLocation from '../screens/ShareLocation';

/* INCHARGE */
import InchargeLogin from '../screens/InchargeLogin';
import InchargeDashboard from '../screens/InchargeDashboard';
import InchargeViewStd from '../screens/InchargeViewStd';
import InchargeAttendance from '../screens/InchargeAttendance';
import InchargeEvenAttendance from '../screens/incharge-evenattendance';


/* PARENT */
import ParentLogin from '../screens/ParentLogin';
import ParentRegister from '../screens/ParentRegister';
import ParentDashboard from '../screens/ParentDashboard';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}
    >
      {/* HOME */}
      <Stack.Screen name="Home" component={HomeScreen} />

      {/* ADMIN */}
      <Stack.Screen name="AdminLogin" component={AdminLogin} />
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      <Stack.Screen name="AddStudent" component={AddStudent} />
      <Stack.Screen name="ViewStudents" component={ViewStudents} />
      <Stack.Screen name="ShareLocation" component={ShareLocation} />

      {/* INCHARGE */}
      <Stack.Screen name="InchargeLogin" component={InchargeLogin} />
      <Stack.Screen name="InchargeDashboard" component={InchargeDashboard} />
      <Stack.Screen name="InchargeViewStd" component={InchargeViewStd} />
      <Stack.Screen name="InchargeAttendance" component={InchargeAttendance} />
      <Stack.Screen name="InchargeEvenAttendance" component={InchargeEvenAttendance} />

      {/* PARENT */}
      <Stack.Screen name="ParentLogin" component={ParentLogin} />
      <Stack.Screen name="ParentRegister" component={ParentRegister} />
      <Stack.Screen name="ParentDashboard" component={ParentDashboard} />
    </Stack.Navigator>
  );
}

// Inside your navigator

// Inside Stack.Navigator, add:
