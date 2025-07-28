import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Chip, Text, useTheme, IconButton } from 'react-native-paper';
import { format, parseISO, isBefore, isToday } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { PetOwnerScreenProps } from '../../navigation/types';
import { NotificationService } from '../../services/NotificationService';

type Props = PetOwnerScreenProps<'AppointmentHistory'>;
type FilterType = 'all' | 'upcoming' | 'completed' | 'cancelled';

export default function AppointmentHistory({ navigation }: Props) {
  const theme = useTheme();
  const { currentUser, appointments, pets, doctors, updateAppointment } = useApp();
  const [filter, setFilter] = useState<FilterType>('upcoming');
  const [showFilters, setShowFilters] = useState(true);

  const filteredAppointments = useMemo(() => {
    if (!currentUser) return [];

    return appointments
      .filter(appointment => appointment.petOwnerId === currentUser.profileId)
      .filter(appointment => {
        const appointmentDate = parseISO(appointment.dateTime);
        const isUpcoming = !isBefore(appointmentDate, new Date()) || isToday(appointmentDate);

        switch (filter) {
          case 'upcoming':
            return isUpcoming && appointment.status === 'scheduled';
          case 'completed':
            return appointment.status === 'completed';
          case 'cancelled':
            return appointment.status === 'cancelled';
          default:
            return true;
        }
      })
      .sort((a, b) => {
        const dateA = parseISO(a.dateTime);
        const dateB = parseISO(b.dateTime);
        return dateB.getTime() - dateA.getTime();
      });
  }, [appointments, currentUser, filter]);

  const handleCancelAppointment = async (appointmentId: string) => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (!appointment) return;

    const updatedAppointment = {
      ...appointment,
      status: 'cancelled' as const,
    };
    updateAppointment(updatedAppointment);

    try {
      await NotificationService.cancelAppointmentReminders(appointmentId);
    } catch (error) {
      console.error('Error canceling appointment notifications:', error);
    }
  };

  const renderAppointment = (appointment: typeof appointments[0]) => {
    const pet = pets.find(p => p.id === appointment.petId);
    const doctor = doctors.find(d => d.id === appointment.doctorId);
    const appointmentDate = parseISO(appointment.dateTime);
    const isUpcoming = !isBefore(appointmentDate, new Date()) || isToday(appointmentDate);

    return (
      <Card key={appointment.id} style={styles.appointmentCard}>
        <Card.Content>
          <View style={styles.appointmentHeader}>
            <View>
              <Text variant="titleMedium">{pet?.name}</Text>
              <Text variant="bodyMedium" style={styles.doctorName}>Dr. {doctor?.name}</Text>
            </View>
            <Chip
              style={[
                styles.statusChip,
                {
                  backgroundColor:
                    appointment.status === 'scheduled'
                      ? theme.colors.primary
                      : appointment.status === 'completed'
                      ? theme.colors.secondary
                      : theme.colors.error,
                },
              ]}
            >
              {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
            </Chip>
          </View>

          <View style={styles.appointmentDetails}>
            <Text variant="bodyMedium">
              {format(appointmentDate, 'MMM d, yyyy')} at {format(appointmentDate, 'h:mm a')}
            </Text>
            <Text variant="bodyMedium" style={styles.disease}>
              Reason: {appointment.disease}
            </Text>
          </View>

          {appointment.status === 'scheduled' && (
            <View style={styles.actions}>
              <Button
                mode="contained"
                onPress={() => navigation.navigate('BookAppointment', { doctorId: doctor?.id || '' })}
                style={styles.actionButton}
              >
                Reschedule
              </Button>
              <Button
                mode="outlined"
                onPress={() => handleCancelAppointment(appointment.id)}
                style={styles.actionButton}
                textColor={theme.colors.error}
              >
                Cancel
              </Button>
            </View>
          )}
        </Card.Content>
      </Card>
    );
  };

  const renderFilterChips = () => {
    const filters: { label: string; value: FilterType }[] = [
      { label: 'All', value: 'all' },
      { label: 'Upcoming', value: 'upcoming' },
      { label: 'Completed', value: 'completed' },
      { label: 'Cancelled', value: 'cancelled' },
    ];

    return (
      <View style={styles.filterContainer}>
        <View style={styles.filterHeader}>
          <Text variant="titleMedium">Filter by Status</Text>
          <IconButton
            icon={showFilters ? 'chevron-up' : 'chevron-down'}
            size={24}
            onPress={() => setShowFilters(!showFilters)}
          />
        </View>
        {showFilters && (
          <View style={styles.chipContainer}>
            {filters.map(({ label, value }) => (
              <Chip
                key={value}
                selected={filter === value}
                onPress={() => setFilter(value)}
                style={styles.filterChip}
              >
                {label}
              </Chip>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {renderFilterChips()}
      <ScrollView style={styles.appointmentList}>
        {filteredAppointments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text variant="titleMedium">No appointments found</Text>
            <Text variant="bodyMedium" style={styles.emptyStateText}>
              {filter === 'upcoming'
                ? "You don't have any upcoming appointments"
                : `No ${filter} appointments`}
            </Text>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('DoctorDirectory')}
              style={styles.bookButton}
            >
              Book an Appointment
            </Button>
          </View>
        ) : (
          filteredAppointments.map(renderAppointment)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  filterContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 16,
    padding: 8,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  filterChip: {
    marginBottom: 0,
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
  },
  doctorName: {
    marginTop: 4,
    color: '#666',
  },
  statusChip: {
    borderRadius: 16,
  },
  appointmentDetails: {
    marginTop: 12,
  },
  disease: {
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 32,
  },
  emptyStateText: {
    marginTop: 8,
    marginBottom: 16,
    color: '#666',
  },
  bookButton: {
    minWidth: 200,
  },
}); 