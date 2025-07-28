import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Text, useTheme } from 'react-native-paper';
import { format, isSameDay, parseISO } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { Doctor } from '../../types';
import { DoctorScreenProps } from '../../navigation/types';

type Props = DoctorScreenProps<'DoctorHome'>;

export default function DoctorHome({ navigation }: Props) {
  const theme = useTheme();
  const { currentUser, doctors, appointments, logout } = useApp();
  const doctor = doctors.find(d => d.id === currentUser?.profileId) as Doctor;

  const todayAppointments = useMemo(() => {
    const today = new Date();
    return appointments
      .filter(apt => 
        apt.doctorId === doctor.id &&
        isSameDay(parseISO(apt.dateTime), today)
      )
      .sort((a, b) => parseISO(a.dateTime).getTime() - parseISO(b.dateTime).getTime());
  }, [appointments, doctor]);

  const upcomingAppointments = useMemo(() => {
    const today = new Date();
    return appointments
      .filter(apt => 
        apt.doctorId === doctor.id &&
        parseISO(apt.dateTime) > today &&
        !isSameDay(parseISO(apt.dateTime), today)
      )
      .sort((a, b) => parseISO(a.dateTime).getTime() - parseISO(b.dateTime).getTime())
      .slice(0, 5); // Show next 5 upcoming appointments
  }, [appointments, doctor]);

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.welcomeCard}>
        <Card.Content>
          <View style={styles.welcomeHeader}>
            <View>
              <Text variant="headlineMedium">Welcome, Dr. {doctor.name}</Text>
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
          onPress={() => navigation.navigate('ScheduleManagement')}
          style={styles.actionButton}
        >
          Manage Schedule
        </Button>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('AppointmentList')}
          style={styles.actionButton}
        >
          View All Appointments
        </Button>
      </View>

      <Card style={styles.card}>
        <Card.Title title="Today's Appointments" />
        <Card.Content>
          {todayAppointments.length === 0 ? (
            <Text>No appointments scheduled for today</Text>
          ) : (
            todayAppointments.map(apt => (
              <View key={apt.id} style={styles.appointmentItem}>
                <View>
                  <Text variant="titleMedium">
                    {format(parseISO(apt.dateTime), 'h:mm a')}
                  </Text>
                  <Text variant="bodyMedium">Reason: {apt.disease}</Text>
                </View>
                <Button
                  mode="outlined"
                  onPress={() => navigation.navigate('AppointmentDetails', { appointmentId: apt.id })}
                >
                  View
                </Button>
              </View>
            ))
          )}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Upcoming Appointments" />
        <Card.Content>
          {upcomingAppointments.length === 0 ? (
            <Text>No upcoming appointments</Text>
          ) : (
            upcomingAppointments.map(apt => (
              <View key={apt.id} style={styles.appointmentItem}>
                <View>
                  <Text variant="titleMedium">
                    {format(parseISO(apt.dateTime), 'MMM d, h:mm a')}
                  </Text>
                  <Text variant="bodyMedium">Reason: {apt.disease}</Text>
                </View>
                <Button
                  mode="outlined"
                  onPress={() => navigation.navigate('AppointmentDetails', { appointmentId: apt.id })}
                >
                  View
                </Button>
              </View>
            ))
          )}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Quick Stats" />
        <Card.Content>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text variant="headlineMedium">
                {todayAppointments.length}
              </Text>
              <Text variant="bodyMedium">Today</Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineMedium">
                {upcomingAppointments.length}
              </Text>
              <Text variant="bodyMedium">Upcoming</Text>
            </View>
            <View style={styles.statItem}>
              <Text variant="headlineMedium">
                {doctor.rating}
              </Text>
              <Text variant="bodyMedium">Rating</Text>
            </View>
          </View>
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
  appointmentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  statItem: {
    alignItems: 'center',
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