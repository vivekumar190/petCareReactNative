import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { AuthStackParamList, DoctorStackParamList, PetOwnerStackParamList, RootStackParamList } from './types';

// Import screens
import Login from '../screens/auth/Login';
import Register from '../screens/auth/Register';
import DoctorHome from '../screens/doctor/DoctorHome';
import ScheduleManagement from '../screens/doctor/ScheduleManagement';
import AppointmentList from '../screens/doctor/AppointmentList';
import AppointmentDetails from '../screens/doctor/AppointmentDetails';
import PetOwnerHome from '../screens/petOwner/PetOwnerHome';
import DoctorDirectory from '../screens/petOwner/DoctorDirectory';
import DoctorDetails from '../screens/petOwner/DoctorDetails';
import BookAppointment from '../screens/petOwner/BookAppointment';
import PetList from '../screens/petOwner/PetList';
import PetDetails from '../screens/petOwner/PetDetails';
import AppointmentHistory from '../screens/petOwner/AppointmentHistory';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const DoctorStack = createNativeStackNavigator<DoctorStackParamList>();
const PetOwnerStack = createNativeStackNavigator<PetOwnerStackParamList>();

const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ headerTitleStyle: { fontSize: 20 } }}>
    <AuthStack.Screen name="Login" component={Login} />
    <AuthStack.Screen name="Register" component={Register} />
  </AuthStack.Navigator>
);

const DoctorNavigator = () => (
  <DoctorStack.Navigator screenOptions={{ headerTitleStyle: { fontSize: 20 } }}>
    <DoctorStack.Screen name="DoctorHome" component={DoctorHome} options={{ title: 'Home' }} />
    <DoctorStack.Screen name="ScheduleManagement" component={ScheduleManagement} options={{ title: 'Manage Schedule' }} />
    <DoctorStack.Screen name="AppointmentList" component={AppointmentList} options={{ title: 'Appointments' }} />
    <DoctorStack.Screen name="AppointmentDetails" component={AppointmentDetails} options={{ title: 'Appointment Details' }} />
  </DoctorStack.Navigator>
);

const PetOwnerNavigator = () => (
  <PetOwnerStack.Navigator screenOptions={{ headerTitleStyle: { fontSize: 20 } }}>
    <PetOwnerStack.Screen name="PetOwnerHome" component={PetOwnerHome} options={{ title: 'Home' }} />
    <PetOwnerStack.Screen name="DoctorDirectory" component={DoctorDirectory} options={{ title: 'Find a Doctor' }} />
    <PetOwnerStack.Screen name="DoctorDetails" component={DoctorDetails} options={{ title: 'Doctor Profile' }} />
    <PetOwnerStack.Screen name="BookAppointment" component={BookAppointment} options={{ title: 'Book Appointment' }} />
    <PetOwnerStack.Screen name="PetList" component={PetList} options={{ title: 'My Pets' }} />
    <PetOwnerStack.Screen name="PetDetails" component={PetDetails} options={{ title: 'Pet Details' }} />
    <PetOwnerStack.Screen name="AppointmentHistory" component={AppointmentHistory} options={{ title: 'Appointment History' }} />
  </PetOwnerStack.Navigator>
);

export const Navigation = () => {
  const { currentUser } = useApp();

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {!currentUser ? (
        <RootStack.Screen name="Auth" component={AuthNavigator} />
      ) : currentUser.role === 'doctor' ? (
        <RootStack.Screen name="DoctorStack" component={DoctorNavigator} />
      ) : (
        <RootStack.Screen name="PetOwnerStack" component={PetOwnerNavigator} />
      )}
    </RootStack.Navigator>
  );
}; 