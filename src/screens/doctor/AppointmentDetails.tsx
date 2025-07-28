import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Text, TextInput, useTheme, Dialog, Portal } from 'react-native-paper';
import { format, parseISO } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { DoctorScreenProps } from '../../navigation/types';

type Props = DoctorScreenProps<'AppointmentDetails'>;

export default function AppointmentDetails({ route, navigation }: Props) {
  const theme = useTheme();
  const { appointmentId } = route.params;
  const { appointments, pets, petOwners, updateAppointment } = useApp();
  const appointment = appointments.find(a => a.id === appointmentId);
  const pet = pets.find(p => p.id === appointment?.petId);
  const owner = petOwners.find(o => o.id === appointment?.petOwnerId);

  const [notes, setNotes] = useState(appointment?.notes || '');
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);

  if (!appointment || !pet || !owner) {
    return (
      <View style={styles.container}>
        <Text>Appointment not found</Text>
      </View>
    );
  }

  const handleUpdateNotes = () => {
    updateAppointment({
      ...appointment,
      notes,
    });
  };

  const handleCancelAppointment = () => {
    updateAppointment({
      ...appointment,
      status: 'cancelled',
    });
    setShowCancelDialog(false);
    navigation.goBack();
  };

  const handleCompleteAppointment = () => {
    updateAppointment({
      ...appointment,
      status: 'completed',
    });
    setShowCompleteDialog(false);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium">
            {format(parseISO(appointment.dateTime), 'MMMM d, yyyy')}
          </Text>
          <Text variant="titleLarge" style={styles.time}>
            {format(parseISO(appointment.dateTime), 'h:mm a')}
          </Text>

          <View style={styles.section}>
            <Text variant="titleMedium">Status</Text>
            <Text variant="bodyLarge" style={styles.status}>
              {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
            </Text>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Pet Information</Text>
            <Text variant="bodyLarge">{pet.name}</Text>
            <Text variant="bodyMedium">{pet.species} - {pet.breed}</Text>
            <Text variant="bodyMedium">Age: {pet.age} years</Text>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Owner Information</Text>
            <Text variant="bodyLarge">{owner.name}</Text>
            <Text variant="bodyMedium">{owner.phone}</Text>
            <Text variant="bodyMedium">{owner.email}</Text>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Reason for Visit</Text>
            <Text variant="bodyLarge">{appointment.disease}</Text>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Notes</Text>
            <TextInput
              mode="outlined"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              style={styles.notesInput}
            />
            <Button
              mode="contained"
              onPress={handleUpdateNotes}
              style={styles.updateButton}
            >
              Update Notes
            </Button>
          </View>

          {appointment.status === 'scheduled' && (
            <View style={styles.actions}>
              <Button
                mode="contained"
                onPress={() => setShowCompleteDialog(true)}
                style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
              >
                Mark as Completed
              </Button>
              <Button
                mode="contained"
                onPress={() => setShowCancelDialog(true)}
                style={[styles.actionButton, { backgroundColor: theme.colors.error }]}
              >
                Cancel Appointment
              </Button>
            </View>
          )}
        </Card.Content>
      </Card>

      <Portal>
        <Dialog visible={showCancelDialog} onDismiss={() => setShowCancelDialog(false)}>
          <Dialog.Title>Cancel Appointment</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Are you sure you want to cancel this appointment?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowCancelDialog(false)}>No</Button>
            <Button onPress={handleCancelAppointment}>Yes, Cancel</Button>
          </Dialog.Actions>
        </Dialog>

        <Dialog visible={showCompleteDialog} onDismiss={() => setShowCompleteDialog(false)}>
          <Dialog.Title>Complete Appointment</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Mark this appointment as completed?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowCompleteDialog(false)}>No</Button>
            <Button onPress={handleCompleteAppointment}>Yes, Complete</Button>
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
  card: {
    marginBottom: 16,
  },
  time: {
    marginTop: 4,
    color: '#666',
  },
  section: {
    marginTop: 24,
  },
  status: {
    marginTop: 4,
    fontWeight: 'bold',
  },
  notesInput: {
    marginTop: 8,
  },
  updateButton: {
    marginTop: 8,
  },
  actions: {
    marginTop: 24,
    gap: 8,
  },
  actionButton: {
    marginVertical: 4,
  },
}); 