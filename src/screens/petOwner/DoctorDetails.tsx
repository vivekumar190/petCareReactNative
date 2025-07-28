import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Chip, Text, useTheme } from 'react-native-paper';
import { format } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { PetOwnerScreenProps } from '../../navigation/types';

type Props = PetOwnerScreenProps<'DoctorDetails'>;

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function DoctorDetails({ route, navigation }: Props) {
  const theme = useTheme();
  const { doctorId } = route.params;
  const { doctors } = useApp();
  const doctor = doctors.find(d => d.id === doctorId);

  if (!doctor) {
    return (
      <View style={styles.container}>
        <Text>Doctor not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium">Dr. {doctor.name}</Text>
          <Text variant="titleMedium" style={styles.location}>
            {doctor.location}
          </Text>

          <View style={styles.ratingContainer}>
            <Text variant="bodyLarge">
              Rating: {doctor.rating}/5
            </Text>
            <Text variant="bodyLarge" style={styles.experience}>
              {doctor.experience} years experience
            </Text>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Languages</Text>
            <View style={styles.chipContainer}>
              {doctor.languages.map(language => (
                <Chip key={language} style={styles.chip}>
                  {language}
                </Chip>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Specializations</Text>
            <View style={styles.chipContainer}>
              {doctor.specializations.map(specialization => (
                <Chip key={specialization} style={styles.chip}>
                  {specialization}
                </Chip>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Schedule</Text>
            {doctor.schedule.map(schedule => (
              <Card key={schedule.id} style={styles.scheduleCard}>
                <Card.Content>
                  <Text variant="titleMedium">{DAYS[schedule.dayOfWeek]}</Text>
                  <Text variant="bodyMedium">
                    {schedule.startTime} - {schedule.endTime}
                  </Text>
                  <View style={styles.scheduleSpecializations}>
                    {schedule.specializations.map(spec => (
                      <Chip key={spec} style={styles.miniChip}>
                        {spec}
                      </Chip>
                    ))}
                  </View>
                </Card.Content>
              </Card>
            ))}
          </View>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('BookAppointment', { doctorId: doctor.id })}
        style={styles.bookButton}
      >
        Book Appointment
      </Button>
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
  location: {
    marginTop: 4,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  experience: {
    marginLeft: 16,
  },
  section: {
    marginTop: 24,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  chip: {
    margin: 4,
  },
  scheduleCard: {
    marginTop: 8,
  },
  scheduleSpecializations: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  miniChip: {
    margin: 2,
    height: 24,
  },
  bookButton: {
    marginBottom: 16,
  },
}); 