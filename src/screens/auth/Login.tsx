import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Card, TextInput, SegmentedButtons } from 'react-native-paper';
import { useApp } from '../../context/AppContext';
import { AuthScreenProps } from '../../navigation/types';
import { User, Doctor, PetOwner, Pet } from '../../types';

type Props = AuthScreenProps<'Login'>;

// Mock data for demonstration
const MOCK_DOCTORS: Doctor[] = [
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
        dayOfWeek: 1, // Monday
        startTime: '09:00',
        endTime: '17:00',
        isRecurring: true,
        specializations: ['General Checkup', 'Vaccination'],
      },
      {
        id: 's2',
        doctorId: 'd1',
        dayOfWeek: 3, // Wednesday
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
        dayOfWeek: 2, // Tuesday
        startTime: '10:00',
        endTime: '18:00',
        isRecurring: true,
        specializations: ['Dental'],
      },
      {
        id: 's4',
        doctorId: 'd2',
        dayOfWeek: 4, // Thursday
        startTime: '10:00',
        endTime: '18:00',
        isRecurring: true,
        specializations: ['Skin Issues'],
      },
    ],
  },
  {
    id: 'd3',
    name: 'Dr. Michael Chen',
    specializations: ['General Checkup', 'Behavioral Issues', 'Vaccination'],
    experience: 12,
    rating: 4.9,
    location: 'Chicago',
    languages: ['English', 'Mandarin'],
    schedule: [
      {
        id: 's5',
        doctorId: 'd3',
        dayOfWeek: 1,
        startTime: '08:00',
        endTime: '16:00',
        isRecurring: true,
        specializations: ['General Checkup', 'Vaccination'],
      },
      {
        id: 's6',
        doctorId: 'd3',
        dayOfWeek: 4,
        startTime: '08:00',
        endTime: '16:00',
        isRecurring: true,
        specializations: ['Behavioral Issues'],
      },
    ],
  },
  {
    id: 'd4',
    name: 'Dr. Emily Rodriguez',
    specializations: ['Surgery', 'Dental', 'General Checkup'],
    experience: 15,
    rating: 4.7,
    location: 'Houston',
    languages: ['English', 'Spanish'],
    schedule: [
      {
        id: 's7',
        doctorId: 'd4',
        dayOfWeek: 2,
        startTime: '09:00',
        endTime: '17:00',
        isRecurring: true,
        specializations: ['Surgery', 'General Checkup'],
      },
      {
        id: 's8',
        doctorId: 'd4',
        dayOfWeek: 5,
        startTime: '09:00',
        endTime: '17:00',
        isRecurring: true,
        specializations: ['Dental'],
      },
    ],
  },
  {
    id: 'd5',
    name: 'Dr. David Wilson',
    specializations: ['Skin Issues', 'General Checkup', 'Behavioral Issues'],
    experience: 7,
    rating: 4.5,
    location: 'Phoenix',
    languages: ['English'],
    schedule: [
      {
        id: 's9',
        doctorId: 'd5',
        dayOfWeek: 3,
        startTime: '10:00',
        endTime: '18:00',
        isRecurring: true,
        specializations: ['Skin Issues', 'General Checkup'],
      },
      {
        id: 's10',
        doctorId: 'd5',
        dayOfWeek: 5,
        startTime: '10:00',
        endTime: '18:00',
        isRecurring: true,
        specializations: ['Behavioral Issues'],
      },
    ],
  },
];

const MOCK_PET_OWNERS: PetOwner[] = [
  {
    id: 'po1',
    name: 'Alice Brown',
    email: 'alice@example.com',
    phone: '123-456-7890',
    pets: ['p1', 'p2'],
  },
];

const MOCK_PETS: Pet[] = [
  {
    id: 'p1',
    ownerId: 'po1',
    name: 'Max',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: 3,
    medicalHistory: [
      {
        id: 'm1',
        date: '2024-02-15',
        condition: 'Annual Checkup',
        treatment: 'Vaccinations updated',
        doctorId: 'd1',
      },
    ],
  },
  {
    id: 'p2',
    ownerId: 'po1',
    name: 'Luna',
    species: 'Cat',
    breed: 'Siamese',
    age: 2,
    medicalHistory: [
      {
        id: 'm2',
        date: '2024-01-20',
        condition: 'Dental Cleaning',
        treatment: 'Professional cleaning performed',
        doctorId: 'd2',
      },
    ],
  },
];

export default function Login({ navigation }: Props) {
  const { setCurrentUser, addDoctor, addPetOwner, addPet } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'doctor' | 'petOwner'>('petOwner');

  const handleLogin = () => {
    // Mock authentication
    let user: User;

    if (role === 'doctor') {
      // Add mock doctors to the app state
      MOCK_DOCTORS.forEach(doctor => addDoctor(doctor));
      user = {
        id: 'u1',
        role: 'doctor',
        profileId: 'd1', // Using first mock doctor
      };
    } else {
      // Add mock data to the app state
      MOCK_PET_OWNERS.forEach(owner => addPetOwner(owner));
      MOCK_PETS.forEach(pet => addPet(pet));
      user = {
        id: 'u2',
        role: 'petOwner',
        profileId: 'po1', // Using mock pet owner
      };
    }

    setCurrentUser(user);
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="Welcome to PetCare" />
        <Card.Content>
          <SegmentedButtons
            value={role}
            onValueChange={value => setRole(value as 'doctor' | 'petOwner')}
            buttons={[
              { value: 'doctor', label: 'Doctor' },
              { value: 'petOwner', label: 'Pet Owner' },
            ]}
            style={styles.roleToggle}
          />

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            autoCapitalize="none"
          />

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            style={styles.input}
            secureTextEntry
          />

          <Button
            mode="contained"
            onPress={handleLogin}
            style={styles.button}
          >
            Login
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.navigate('Register')}
            style={styles.button}
          >
            Create Account
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  card: {
    elevation: 4,
  },
  roleToggle: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
  },
}); 