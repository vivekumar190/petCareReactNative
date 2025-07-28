import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Text, useTheme } from 'react-native-paper';
import { format, parseISO } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { PetOwner } from '../../types';
import { PetOwnerScreenProps } from '../../navigation/types';

type Props = PetOwnerScreenProps<'PetOwnerHome'>;

export default function PetOwnerHome({ navigation }: Props) {
  const theme = useTheme();
  const { currentUser, petOwners, pets, appointments, doctors, logout } = useApp();
  const petOwner = petOwners.find(po => po.id === currentUser?.profileId) as PetOwner;
  const userPets = pets.filter(pet => pet.ownerId === petOwner.id);

  const upcomingAppointments = useMemo(() => {
    const today = new Date();
    return appointments
      .filter(apt => 
        apt.petOwnerId === petOwner.id &&
        parseISO(apt.dateTime) >= today
      )
      .sort((a, b) => parseISO(a.dateTime).getTime() - parseISO(b.dateTime).getTime())
      .slice(0, 5); // Show next 5 upcoming appointments
  }, [appointments, petOwner]);

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.welcomeCard}>
        <Card.Content>
          <View style={styles.welcomeHeader}>
            <View>
              <Text variant="headlineMedium">Welcome, {petOwner.name}</Text>
              <Text variant="bodyLarge" style={styles.subtitle}>
                {format(new Date(), 'EEEE, MMMM d, yyyy')}
              </Text>
            </View>
            <Button
              mode="outlined"
              onPress={logout}
              style={styles.logoutButton}
            >
              Logout
            </Button>
          </View>
        </Card.Content>
      </Card>

      <View style={styles.quickActions}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('DoctorDirectory')}
          style={styles.actionButton}
        >
          Find Doctor
        </Button>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('PetList')}
          style={styles.actionButton}
        >
          My Pets
        </Button>
      </View>

      <Card style={styles.card}>
        <Card.Title title="My Pets" />
        <Card.Content>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.petsContainer}>
              {userPets.map(pet => (
                <Card
                  key={pet.id}
                  style={styles.petCard}
                  onPress={() => navigation.navigate('PetDetails', { petId: pet.id })}
                >
                  <Card.Content>
                    <Text variant="titleMedium">{pet.name}</Text>
                    <Text variant="bodyMedium">{pet.species}</Text>
                    <Text variant="bodySmall">{pet.breed}</Text>
                  </Card.Content>
                </Card>
              ))}
              <Button
                mode="outlined"
                onPress={() => navigation.navigate('PetList')}
                style={styles.addPetButton}
              >
                Add Pet
              </Button>
            </View>
          </ScrollView>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Upcoming Appointments" />
        <Card.Content>
          {upcomingAppointments.length === 0 ? (
            <Text>No upcoming appointments</Text>
          ) : (
            upcomingAppointments.map(apt => {
              const pet = pets.find(p => p.id === apt.petId);
              const doctor = doctors.find(d => d.id === apt.doctorId);

              return (
                <View key={apt.id} style={styles.appointmentItem}>
                  <View>
                    <Text variant="titleMedium">
                      {format(parseISO(apt.dateTime), 'MMM d, h:mm a')}
                    </Text>
                    <Text variant="bodyMedium">
                      {pet?.name} with Dr. {doctor?.name}
                    </Text>
                    <Text variant="bodySmall">Reason: {apt.disease}</Text>
                  </View>
                  <Button
                    mode="outlined"
                    onPress={() => navigation.navigate('AppointmentHistory')}
                  >
                    View
                  </Button>
                </View>
              );
            })
          )}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Quick Actions" />
        <Card.Content>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('DoctorDirectory')}
            style={styles.button}
          >
            Book New Appointment
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('AppointmentHistory')}
            style={styles.button}
          >
            View Appointment History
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
  welcomeCard: {
    marginBottom: 16,
  },
  subtitle: {
    marginTop: 8,
    color: '#666',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  card: {
    marginBottom: 16,
  },
  petsContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  petCard: {
    width: 150,
    marginRight: 8,
  },
  addPetButton: {
    width: 150,
    justifyContent: 'center',
  },
  appointmentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  button: {
    marginTop: 8,
  },
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  logoutButton: {
    marginLeft: 8,
  },
}); 