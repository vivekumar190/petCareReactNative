import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Text, TextInput, Portal, Dialog, useTheme } from 'react-native-paper';
import { format } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { MedicalRecord } from '../../types';
import { PetOwnerScreenProps } from '../../navigation/types';

type Props = PetOwnerScreenProps<'PetDetails'>;

export default function PetDetails({ route, navigation }: Props) {
  const theme = useTheme();
  const { petId } = route.params;
  const { pets, doctors, updatePet } = useApp();
  const pet = pets.find(p => p.id === petId);

  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editedPet, setEditedPet] = useState({
    name: pet?.name || '',
    species: pet?.species || '',
    breed: pet?.breed || '',
    age: pet?.age.toString() || '',
  });

  if (!pet) {
    return (
      <View style={styles.container}>
        <Text>Pet not found</Text>
      </View>
    );
  }

  const handleUpdatePet = () => {
    const updatedPet = {
      ...pet,
      name: editedPet.name,
      species: editedPet.species,
      breed: editedPet.breed,
      age: parseInt(editedPet.age) || 0,
    };

    updatePet(updatedPet);
    setShowEditDialog(false);
  };

  const renderMedicalRecord = (record: MedicalRecord) => {
    const doctor = doctors.find(d => d.id === record.doctorId);

    return (
      <Card key={record.id} style={styles.recordCard}>
        <Card.Content>
          <Text variant="titleMedium">
            {format(new Date(record.date), 'MMMM d, yyyy')}
          </Text>
          <Text variant="bodyLarge" style={styles.condition}>
            {record.condition}
          </Text>
          <Text variant="bodyMedium" style={styles.treatment}>
            Treatment: {record.treatment}
          </Text>
          <Text variant="bodySmall" style={styles.doctor}>
            Doctor: Dr. {doctor?.name || 'Unknown'}
          </Text>
        </Card.Content>
      </Card>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.infoCard}>
        <Card.Content>
          <View style={styles.header}>
            <View>
              <Text variant="headlineMedium">{pet.name}</Text>
              <Text variant="titleMedium" style={styles.breed}>
                {pet.species} - {pet.breed}
              </Text>
              <Text variant="bodyLarge">Age: {pet.age} years</Text>
            </View>
            <Button
              mode="contained"
              onPress={() => setShowEditDialog(true)}
            >
              Edit
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.recordsCard}>
        <Card.Title title="Medical History" />
        <Card.Content>
          {pet.medicalHistory.length === 0 ? (
            <Text style={styles.noRecords}>No medical records yet</Text>
          ) : (
            pet.medicalHistory
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map(renderMedicalRecord)
          )}
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('DoctorDirectory')}
        style={styles.bookButton}
      >
        Book New Appointment
      </Button>

      <Portal>
        <Dialog visible={showEditDialog} onDismiss={() => setShowEditDialog(false)}>
          <Dialog.Title>Edit Pet Information</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Pet Name"
              value={editedPet.name}
              onChangeText={name => setEditedPet(prev => ({ ...prev, name }))}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Species"
              value={editedPet.species}
              onChangeText={species => setEditedPet(prev => ({ ...prev, species }))}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Breed"
              value={editedPet.breed}
              onChangeText={breed => setEditedPet(prev => ({ ...prev, breed }))}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Age (years)"
              value={editedPet.age}
              onChangeText={age => setEditedPet(prev => ({ ...prev, age }))}
              mode="outlined"
              style={styles.input}
              keyboardType="numeric"
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowEditDialog(false)}>Cancel</Button>
            <Button
              onPress={handleUpdatePet}
              disabled={!editedPet.name || !editedPet.species || !editedPet.breed || !editedPet.age}
            >
              Update
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  infoCard: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  breed: {
    marginTop: 4,
    color: '#666',
  },
  recordsCard: {
    marginBottom: 16,
  },
  recordCard: {
    marginBottom: 12,
  },
  condition: {
    marginTop: 4,
    fontWeight: 'bold',
  },
  treatment: {
    marginTop: 4,
  },
  doctor: {
    marginTop: 8,
    color: '#666',
  },
  input: {
    marginBottom: 12,
  },
  bookButton: {
    marginBottom: 16,
  },
  noRecords: {
    textAlign: 'center',
    marginVertical: 20,
    color: '#666',
  },
}); 