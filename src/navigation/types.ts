import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type DoctorStackParamList = {
  DoctorHome: undefined;
  ScheduleManagement: undefined;
  AppointmentList: undefined;
  AppointmentDetails: { appointmentId: string };
};

export type PetOwnerStackParamList = {
  PetOwnerHome: undefined;
  DoctorDirectory: undefined;
  DoctorDetails: { doctorId: string };
  BookAppointment: { doctorId: string };
  PetList: undefined;
  PetDetails: { petId: string };
  AppointmentHistory: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  DoctorStack: undefined;
  PetOwnerStack: undefined;
};

export type DoctorScreenProps<T extends keyof DoctorStackParamList> = 
  NativeStackScreenProps<DoctorStackParamList, T>;

export type PetOwnerScreenProps<T extends keyof PetOwnerStackParamList> = 
  NativeStackScreenProps<PetOwnerStackParamList, T>;

export type AuthScreenProps<T extends keyof AuthStackParamList> = 
  NativeStackScreenProps<AuthStackParamList, T>; 