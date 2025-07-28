export interface Doctor {
  id: string;
  name: string;
  specializations: string[];
  experience: number;
  rating: number;
  location: string;
  languages: string[];
  schedule: Schedule[];
}

export interface Schedule {
  id: string;
  doctorId: string;
  dayOfWeek: number; // 0-6 for Sunday-Saturday
  startTime: string; // HH:mm format
  endTime: string;
  isRecurring: boolean;
  specializations: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  petOwnerId: string;
  petId: string;
  dateTime: string; // ISO string
  status: 'scheduled' | 'completed' | 'cancelled';
  disease: string;
  notes?: string;
}

export interface Pet {
  id: string;
  ownerId: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  medicalHistory: MedicalRecord[];
}

export interface MedicalRecord {
  id: string;
  date: string;
  condition: string;
  treatment: string;
  doctorId: string;
}

export interface PetOwner {
  id: string;
  name: string;
  email: string;
  phone: string;
  pets: string[]; // Array of pet IDs
}

export type UserRole = 'doctor' | 'petOwner';

export interface User {
  id: string;
  role: UserRole;
  profileId: string; // References either Doctor.id or PetOwner.id
} 