import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, TextInput, Text, useTheme, Portal, Dialog } from 'react-native-paper';
import { useApp } from '../../context/AppContext';
import { Pet } from '../../types';
import { PetOwnerScreenProps } from '../../navigation/types';

type Props = PetOwnerScreenProps<'PetList'>;

export default function PetList({ navigation }: Props) {
  const theme = useTheme();
  const { currentUser, pets, addPet } = useApp();
  const userPets = pets.filter(pet => pet.ownerId === currentUser?.profileId);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newPet, setNewPet] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
  });

  const handleAddPet = () => {
    if (!currentUser) return;

    const pet: Pet = {
      id: Date.now().toString(),
      ownerId: currentUser.profileId,
      name: newPet.name,
      species: newPet.species,
      breed: newPet.breed,
      age: parseInt(newPet.age) || 0,
      medicalHistory: [],
    };

    addPet(pet);
    setShowAddDialog(false);
    setNewPet({ name: '', species: '', breed: '', age: '' });
  };

  const renderPet = (pet: Pet) => (
    <Card
      key={pet.id}
      style={styles.petCard}
      onPress={() => navigation.navigate('PetDetails', { petId: pet.id })}
    >
      <Card.Content>
        <Text variant="headlineSmall">{pet.name}</Text>
        <Text variant="bodyLarge" style={styles.species}>
          {pet.species} - {pet.breed}
        </Text>
        <Text variant="bodyMedium">Age: {pet.age} years</Text>
        <Text variant="bodyMedium" style={styles.records}>
          Medical Records: {pet.medicalHistory.length}
        </Text>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => navigation.navigate('PetDetails', { petId: pet.id })}>
          View Details
        </Button>
      </Card.Actions>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Button
        mode="contained"
        onPress={() => setShowAddDialog(true)}
        style={styles.addButton}
        icon="plus"
      >
        Add New Pet
      </Button>

      <ScrollView style={styles.petList}>
        {userPets.length === 0 ? (
          <Text style={styles.noPets}>No pets added yet</Text>
        ) : (
          userPets.map(renderPet)
        )}
      </ScrollView>

      <Portal>
        <Dialog visible={showAddDialog} onDismiss={() => setShowAddDialog(false)}>
          <Dialog.Title>Add New Pet</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Pet Name"
              value={newPet.name}
              onChangeText={name => setNewPet(prev => ({ ...prev, name }))}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Species"
              value={newPet.species}
              onChangeText={species => setNewPet(prev => ({ ...prev, species }))}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Breed"
              value={newPet.breed}
              onChangeText={breed => setNewPet(prev => ({ ...prev, breed }))}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Age (years)"
              value={newPet.age}
              onChangeText={age => setNewPet(prev => ({ ...prev, age }))}
              mode="outlined"
              style={styles.input}
              keyboardType="numeric"
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowAddDialog(false)}>Cancel</Button>
            <Button
              onPress={handleAddPet}
              disabled={!newPet.name || !newPet.species || !newPet.breed || !newPet.age}
            >
              Add Pet
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  addButton: {
    marginBottom: 16,
  },
  petList: {
    flex: 1,
  },
  petCard: {
    marginBottom: 16,
  },
  species: {
    marginTop: 4,
  },
  records: {
    marginTop: 8,
    color: '#666',
  },
  input: {
    marginBottom: 12,
  },
  noPets: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
}); 