import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Chip, Text, useTheme } from 'react-native-paper';
import { format, parseISO, isBefore, isToday } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { Doctor } from '../../types';
import { DoctorScreenProps } from '../../navigation/types';

type Props = DoctorScreenProps<'AppointmentList'>;

type FilterType = 'all' | 'upcoming' | 'past' | 'today';

export default function AppointmentList({ navigation }: Props) {
  const theme = useTheme();
  const { currentUser, doctors, appointments, pets } = useApp();
  const doctor = doctors.find(d => d.id === currentUser?.profileId) as Doctor;
  const [filter, setFilter] = useState<FilterType>('upcoming');

  const filteredAppointments = useMemo(() => {
    const doctorAppointments = appointments.filter(apt => apt.doctorId === doctor.id);
    const now = new Date();

    switch (filter) {
      case 'upcoming':
        return doctorAppointments.filter(apt => 
          parseISO(apt.dateTime) > now
        );
      case 'past':
        return doctorAppointments.filter(apt => 
          isBefore(parseISO(apt.dateTime), now) && !isToday(parseISO(apt.dateTime))
        );
      case 'today':
        return doctorAppointments.filter(apt => 
          isToday(parseISO(apt.dateTime))
        );
      default:
        return doctorAppointments;
    }
  }, [appointments, doctor, filter]);

  const renderAppointment = (appointment: typeof appointments[0]) => {
    const pet = pets.find(p => p.id === appointment.petId);
    const appointmentDate = parseISO(appointment.dateTime);

    return (
      <Card key={appointment.id} style={styles.appointmentCard}>
        <Card.Content>
          <View style={styles.appointmentHeader}>
            <View>
              <Text variant="titleMedium">
                {format(appointmentDate, 'MMM d, yyyy')}
              </Text>
              <Text variant="titleLarge">
                {format(appointmentDate, 'h:mm a')}
              </Text>
            </View>
            <Chip
              mode="flat"
              style={[
                styles.statusChip,
                { backgroundColor: getStatusColor(appointment.status) }
              ]}
            >
              {appointment.status}
            </Chip>
          </View>

          <View style={styles.petInfo}>
            <Text variant="bodyLarge">Pet: {pet?.name}</Text>
            <Text variant="bodyMedium">Type: {pet?.species} ({pet?.breed})</Text>
          </View>

          <Text variant="bodyMedium" style={styles.reason}>
            Reason: {appointment.disease}
          </Text>

          {appointment.notes && (
            <Text variant="bodySmall" style={styles.notes}>
              Notes: {appointment.notes}
            </Text>
          )}

          <Button
            mode="contained"
            onPress={() => navigation.navigate('AppointmentDetails', { appointmentId: appointment.id })}
            style={styles.viewButton}
          >
            View Details
          </Button>
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        <Chip
          selected={filter === 'all'}
          onPress={() => setFilter('all')}
          style={styles.filterChip}
        >
          All
        </Chip>
        <Chip
          selected={filter === 'upcoming'}
          onPress={() => setFilter('upcoming')}
          style={styles.filterChip}
        >
          Upcoming
        </Chip>
        <Chip
          selected={filter === 'today'}
          onPress={() => setFilter('today')}
          style={styles.filterChip}
        >
          Today
        </Chip>
        <Chip
          selected={filter === 'past'}
          onPress={() => setFilter('past')}
          style={styles.filterChip}
        >
          Past
        </Chip>
      </ScrollView>

      <ScrollView style={styles.appointmentList}>
        {filteredAppointments.length === 0 ? (
          <Text style={styles.noAppointments}>No appointments found</Text>
        ) : (
          filteredAppointments
            .sort((a, b) => parseISO(a.dateTime).getTime() - parseISO(b.dateTime).getTime())
            .map(renderAppointment)
        )}
      </ScrollView>
    </View>
  );
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'scheduled':
      return '#4CAF50';
    case 'completed':
      return '#2196F3';
    case 'cancelled':
      return '#F44336';
    default:
      return '#9E9E9E';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterChip: {
    marginRight: 8,
  },
  appointmentList: {
    flex: 1,
  },
  appointmentCard: {
    marginBottom: 16,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  statusChip: {
    minWidth: 100,
    justifyContent: 'center',
  },
  petInfo: {
    marginBottom: 8,
  },
  reason: {
    marginBottom: 4,
  },
  notes: {
    marginTop: 8,
    fontStyle: 'italic',
  },
  viewButton: {
    marginTop: 12,
  },
  noAppointments: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
}); 