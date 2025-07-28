import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appointment, Doctor, Pet, PetOwner, User } from '../types';

// Initial mock data for doctors
const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. John Smith',
    specializations: ['General Checkup', 'Vaccination', 'Surgery'],
    experience: 10,
    rating: 4.8,
    location: 'New York',
    languages: ['English', 'Spanish'],
    schedule: [
      {
        id: 's1',
        doctorId: 'd1',
        dayOfWeek: 1,
        startTime: '09:00',
        endTime: '17:00',
        isRecurring: true,
        specializations: ['General Checkup', 'Vaccination'],
      },
      {
        id: 's2',
        doctorId: 'd1',
        dayOfWeek: 3,
        startTime: '09:00',
        endTime: '17:00',
        isRecurring: true,
        specializations: ['Surgery'],
      },
    ],
  },
  {
    id: 'd2',
    name: 'Dr. Sarah Johnson',
    specializations: ['Dental', 'Skin Issues'],
    experience: 8,
    rating: 4.6,
    location: 'Los Angeles',
    languages: ['English'],
    schedule: [
      {
        id: 's3',
        doctorId: 'd2',
        dayOfWeek: 2,
        startTime: '10:00',
        endTime: '18:00',
        isRecurring: true,
        specializations: ['Dental'],
      },
      {
        id: 's4',
        doctorId: 'd2',
        dayOfWeek: 4,
        startTime: '10:00',
        endTime: '18:00',
        isRecurring: true,
        specializations: ['Skin Issues'],
      },
    ],
  },
];

interface AppContextType {
  currentUser: User | null;
  doctors: Doctor[];
  pets: Pet[];
  petOwners: PetOwner[];
  appointments: Appointment[];
  setCurrentUser: (user: User | null) => void;
  addDoctor: (doctor: Doctor) => void;
  updateDoctor: (doctor: Doctor) => void;
  addPet: (pet: Pet) => void;
  updatePet: (pet: Pet) => void;
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (appointment: Appointment) => void;
  addPetOwner: (petOwner: PetOwner) => void;
  updatePetOwner: (petOwner: PetOwner) => void;
  logout: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [petOwners, setPetOwners] = useState<PetOwner[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Load data from AsyncStorage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('currentUser');
        const storedDoctors = await AsyncStorage.getItem('doctors');
        const storedPets = await AsyncStorage.getItem('pets');
        const storedPetOwners = await AsyncStorage.getItem('petOwners');
        const storedAppointments = await AsyncStorage.getItem('appointments');

        if (storedUser) setCurrentUser(JSON.parse(storedUser));
        if (storedDoctors) {
          setDoctors(JSON.parse(storedDoctors));
        } else {
          // Initialize with mock data if no doctors exist
          setDoctors(INITIAL_DOCTORS);
          await AsyncStorage.setItem('doctors', JSON.stringify(INITIAL_DOCTORS));
        }
        if (storedPets) setPets(JSON.parse(storedPets));
        if (storedPetOwners) setPetOwners(JSON.parse(storedPetOwners));
        if (storedAppointments) setAppointments(JSON.parse(storedAppointments));
      } catch (error) {
        console.error('Error loading data from AsyncStorage:', error);
        // Initialize with mock data if there's an error
        setDoctors(INITIAL_DOCTORS);
      }
    };

    loadData();
  }, []);

  // Save data to AsyncStorage whenever it changes
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('currentUser', JSON.stringify(currentUser));
        await AsyncStorage.setItem('doctors', JSON.stringify(doctors));
        await AsyncStorage.setItem('pets', JSON.stringify(pets));
        await AsyncStorage.setItem('petOwners', JSON.stringify(petOwners));
        await AsyncStorage.setItem('appointments', JSON.stringify(appointments));
      } catch (error) {
        console.error('Error saving data to AsyncStorage:', error);
      }
    };

    saveData();
  }, [currentUser, doctors, pets, petOwners, appointments]);

  const addDoctor = (doctor: Doctor) => {
    console.log('Adding doctor:', doctor); // Debug log
    setDoctors(prev => {
      const newDoctors = [...prev, doctor];
      console.log('Updated doctors list:', newDoctors); // Debug log
      return newDoctors;
    });
  };

  const updateDoctor = (doctor: Doctor) => {
    setDoctors(prev => prev.map(d => d.id === doctor.id ? doctor : d));
  };

  const addPet = (pet: Pet) => {
    setPets(prev => [...prev, pet]);
  };

  const updatePet = (pet: Pet) => {
    setPets(prev => prev.map(p => p.id === pet.id ? pet : p));
  };

  const addAppointment = (appointment: Appointment) => {
    setAppointments(prev => [...prev, appointment]);
  };

  const updateAppointment = (appointment: Appointment) => {
    setAppointments(prev => prev.map(a => a.id === appointment.id ? appointment : a));
  };

  const addPetOwner = (petOwner: PetOwner) => {
    setPetOwners(prev => [...prev, petOwner]);
  };

  const updatePetOwner = (petOwner: PetOwner) => {
    setPetOwners(prev => prev.map(p => p.id === petOwner.id ? petOwner : p));
  };

  const logout = async () => {
    try {
      await AsyncStorage.clear();
      setCurrentUser(null);
      setDoctors(INITIAL_DOCTORS); // Reset to initial doctors
      setPets([]);
      setPetOwners([]);
      setAppointments([]);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  // Debug log for doctors list
  useEffect(() => {
    console.log('Current doctors list:', doctors);
  }, [doctors]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        doctors,
        pets,
        petOwners,
        appointments,
        setCurrentUser,
        addDoctor,
        updateDoctor,
        addPet,
        updatePet,
        addAppointment,
        updateAppointment,
        addPetOwner,
        updatePetOwner,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}; 