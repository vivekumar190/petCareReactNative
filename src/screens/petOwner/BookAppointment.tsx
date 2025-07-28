import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Chip, Text, useTheme } from 'react-native-paper';
import { Calendar, DateData } from 'react-native-calendars';
import { format, addDays, isSameDay, parseISO } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { Appointment, Doctor, Pet } from '../../types';
import { PetOwnerScreenProps } from '../../navigation/types';
import { NotificationService } from '../../services/NotificationService';

type Props = PetOwnerScreenProps<'BookAppointment'>;

const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00'
];

export default function BookAppointment({ route, navigation }: Props) {
  const theme = useTheme();
  const { doctorId } = route.params;
  const { currentUser, doctors, pets, appointments, addAppointment } = useApp();
  const doctor = doctors.find(d => d.id === doctorId) as Doctor;
  const userPets = pets.filter(pet => pet.ownerId === currentUser?.profileId);

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedPet, setSelectedPet] = useState<string>('');
  const [selectedDisease, setSelectedDisease] = useState('');

  // Get available time slots for selected date
  const availableSlots = useMemo(() => {
    if (!selectedDate) return [];

    const selectedDayOfWeek = new Date(selectedDate).getDay();
    const doctorSchedule = doctor.schedule.find(s => s.dayOfWeek === selectedDayOfWeek);

    if (!doctorSchedule) return [];

    // Get all possible slots within doctor's schedule
    const possibleSlots = TIME_SLOTS.filter(slot => 
      slot >= doctorSchedule.startTime && slot <= doctorSchedule.endTime
    );

    // Filter out slots that are already booked
    const bookedSlots = appointments
      .filter(apt => 
        apt.doctorId === doctorId &&
        isSameDay(parseISO(apt.dateTime), parseISO(selectedDate))
      )
      .map(apt => format(parseISO(apt.dateTime), 'HH:mm'));

    return possibleSlots.filter(slot => !bookedSlots.includes(slot));
  }, [selectedDate, doctor, appointments]);

  // Get available dates (next 30 days where doctor has schedule)
  const availableDates = useMemo(() => {
    const dates: { [key: string]: { disabled?: boolean } } = {};
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = addDays(today, i);
      const dayOfWeek = date.getDay();
      const hasSchedule = doctor.schedule.some(s => s.dayOfWeek === dayOfWeek);
      
      dates[format(date, 'yyyy-MM-dd')] = {
        disabled: !hasSchedule
      };
    }

    return dates;
  }, [doctor]);

  const handleDateSelect = (date: DateData) => {
    setSelectedDate(date.dateString);
    setSelectedTime('');
  };

  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedTime || !selectedPet || !selectedDisease || !currentUser) return;

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      doctorId: doctor.id,
      petOwnerId: currentUser.profileId,
      petId: selectedPet,
      dateTime: `${selectedDate}T${selectedTime}:00`,
      status: 'scheduled',
      disease: selectedDisease,
    };

    addAppointment(newAppointment);

    // Schedule notifications for the appointment
    try {
      await NotificationService.scheduleAppointmentReminder(newAppointment);
    } catch (error) {
      console.error('Error scheduling appointment notifications:', error);
    }

    navigation.navigate('AppointmentHistory');
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title={`Book Appointment with Dr. ${doctor.name}`} />
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>Select Date</Text>
          <Calendar
            markedDates={{
              ...availableDates,
              [selectedDate]: { selected: true, marked: true }
            }}
            minDate={format(new Date(), 'yyyy-MM-dd')}
            onDayPress={handleDateSelect}
          />

          {selectedDate && (
            <>
              <Text variant="titleMedium" style={styles.sectionTitle}>Available Time Slots</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.timeSlots}>
                  {availableSlots.map(time => (
                    <Chip
                      key={time}
                      selected={selectedTime === time}
                      onPress={() => setSelectedTime(time)}
                      style={styles.timeChip}
                    >
                      {time}
                    </Chip>
                  ))}
                </View>
              </ScrollView>
            </>
          )}

          <Text variant="titleMedium" style={styles.sectionTitle}>Select Pet</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.petsContainer}>
              {userPets.map(pet => (
                <Chip
                  key={pet.id}
                  selected={selectedPet === pet.id}
                  onPress={() => setSelectedPet(pet.id)}
                  style={styles.petChip}
                >
                  {pet.name}
                </Chip>
              ))}
            </View>
          </ScrollView>

          <Text variant="titleMedium" style={styles.sectionTitle}>Reason for Visit</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.diseasesContainer}>
              {doctor.schedule
                .flatMap(s => s.specializations)
                .filter((s, i, arr) => arr.indexOf(s) === i)
                .map(disease => (
                  <Chip
                    key={disease}
                    selected={selectedDisease === disease}
                    onPress={() => setSelectedDisease(disease)}
                    style={styles.diseaseChip}
                  >
                    {disease}
                  </Chip>
                ))}
            </View>
          </ScrollView>

          <Button
            mode="contained"
            onPress={handleBookAppointment}
            disabled={!selectedDate || !selectedTime || !selectedPet || !selectedDisease}
            style={styles.bookButton}
          >
            Book Appointment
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
    marginBottom: 16,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  timeSlots: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timeChip: {
    marginRight: 8,
  },
  petsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  petChip: {
    marginRight: 8,
  },
  diseasesContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  diseaseChip: {
    marginRight: 8,
  },
  bookButton: {
    marginTop: 16,
  },
}); 