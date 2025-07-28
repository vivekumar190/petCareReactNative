import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, TextInput, SegmentedButtons, Chip, Text } from 'react-native-paper';
import { useApp } from '../../context/AppContext';
import { AuthScreenProps } from '../../navigation/types';
import { Doctor, PetOwner, User } from '../../types';

type Props = AuthScreenProps<'Register'>;

const SPECIALIZATIONS = [
  'General Checkup',
  'Vaccination',
  'Dental',
  'Surgery',
  'Skin Issues',
  'Behavioral Issues',
];

const LANGUAGES = ['English', 'Spanish', 'French', 'Mandarin', 'Hindi', 'Arabic'];

export default function Register({ navigation }: Props) {
  const { setCurrentUser, addDoctor, addPetOwner } = useApp();
  const [role, setRole] = useState<'doctor' | 'petOwner'>('petOwner');
  
  // Common fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  // Doctor specific fields
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [selectedSpecializations, setSelectedSpecializations] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['English']);

  const toggleSpecialization = (specialization: string) => {
    if (selectedSpecializations.includes(specialization)) {
      setSelectedSpecializations(prev => prev.filter(s => s !== specialization));
    } else {
      setSelectedSpecializations(prev => [...prev, specialization]);
    }
  };

  const toggleLanguage = (language: string) => {
    if (selectedLanguages.includes(language)) {
      setSelectedLanguages(prev => prev.filter(l => l !== language));
    } else {
      setSelectedLanguages(prev => [...prev, language]);
    }
  };

  const handleRegister = () => {
    const id = Date.now().toString();
    let user: User;

    if (role === 'doctor') {
      console.log('Register - Creating new doctor with fields:', {
        name,
        location,
        experience,
        specializations: selectedSpecializations,
        languages: selectedLanguages,
      });

      const doctor: Doctor = {
        id,
        name,
        specializations: selectedSpecializations,
        experience: parseInt(experience) || 0,
        rating: 5.0, // Default rating for new doctors
        location,
        languages: selectedLanguages,
        schedule: [
          // Add default schedule for weekdays
          {
            id: `s${id}_1`,
            doctorId: id,
            dayOfWeek: 1,
            startTime: '09:00',
            endTime: '17:00',
            isRecurring: true,
            specializations: selectedSpecializations,
          },
          {
            id: `s${id}_2`,
            doctorId: id,
            dayOfWeek: 2,
            startTime: '09:00',
            endTime: '17:00',
            isRecurring: true,
            specializations: selectedSpecializations,
          },
          {
            id: `s${id}_3`,
            doctorId: id,
            dayOfWeek: 3,
            startTime: '09:00',
            endTime: '17:00',
            isRecurring: true,
            specializations: selectedSpecializations,
          },
          {
            id: `s${id}_4`,
            doctorId: id,
            dayOfWeek: 4,
            startTime: '09:00',
            endTime: '17:00',
            isRecurring: true,
            specializations: selectedSpecializations,
          },
          {
            id: `s${id}_5`,
            doctorId: id,
            dayOfWeek: 5,
            startTime: '09:00',
            endTime: '17:00',
            isRecurring: true,
            specializations: selectedSpecializations,
          },
        ],
      };

      console.log('Register - Adding doctor to context:', doctor);
      addDoctor(doctor);

      user = {
        id: `u${id}`,
        role: 'doctor',
        profileId: id,
      };
    } else {
      const petOwner: PetOwner = {
        id,
        name,
        email,
        phone,
        pets: [], // Empty pets array to start
      };

      addPetOwner(petOwner);
      user = {
        id: `u${id}`,
        role: 'petOwner',
        profileId: id,
      };
    }

    console.log('Register - Setting current user:', user);
    setCurrentUser(user);
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="Create Account" />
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
            label="Name"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            style={styles.input}
            secureTextEntry
          />

          <TextInput
            label="Phone"
            value={phone}
            onChangeText={setPhone}
            mode="outlined"
            style={styles.input}
            keyboardType="phone-pad"
          />

          {role === 'doctor' && (
            <>
              <TextInput
                label="Location"
                value={location}
                onChangeText={setLocation}
                mode="outlined"
                style={styles.input}
              />

              <TextInput
                label="Years of Experience"
                value={experience}
                onChangeText={setExperience}
                mode="outlined"
                style={styles.input}
                keyboardType="number-pad"
              />

              <Text variant="titleMedium" style={styles.sectionTitle}>Languages</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {LANGUAGES.map(language => (
                  <Chip
                    key={language}
                    selected={selectedLanguages.includes(language)}
                    onPress={() => toggleLanguage(language)}
                    style={styles.chip}
                  >
                    {language}
                  </Chip>
                ))}
              </ScrollView>

              <Text variant="titleMedium" style={[styles.sectionTitle, { marginTop: 16 }]}>Specializations</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {SPECIALIZATIONS.map(specialization => (
                  <Chip
                    key={specialization}
                    selected={selectedSpecializations.includes(specialization)}
                    onPress={() => toggleSpecialization(specialization)}
                    style={styles.chip}
                  >
                    {specialization}
                  </Chip>
                ))}
              </ScrollView>
            </>
          )}

          <Button
            mode="contained"
            onPress={handleRegister}
            style={styles.button}
            disabled={!name || !email || !password || !phone || (role === 'doctor' && (!location || !experience || selectedSpecializations.length === 0))}
          >
            Create Account
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.navigate('Login')}
            style={styles.button}
          >
            Already have an account? Login
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginVertical: 16,
  },
  roleToggle: {
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  button: {
    marginTop: 8,
  },
}); 