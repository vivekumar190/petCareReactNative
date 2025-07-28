import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Card, Chip, Text, TextInput, useTheme } from 'react-native-paper';
import { Calendar } from 'react-native-calendars';
import { format } from 'date-fns';
import { useApp } from '../../context/AppContext';
import { Doctor, Schedule } from '../../types';
import { DoctorScreenProps } from '../../navigation/types';

type Props = DoctorScreenProps<'ScheduleManagement'>;

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DEFAULT_SPECIALIZATIONS = [
  'General Checkup',
  'Vaccination',
  'Dental',
  'Surgery',
  'Skin Issues',
  'Behavioral Issues',
];

export default function ScheduleManagement({ navigation }: Props) {
  const theme = useTheme();
  const { currentUser, doctors, updateDoctor } = useApp();
  const doctor = doctors.find(d => d.id === currentUser?.profileId) as Doctor;

  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [selectedSpecializations, setSelectedSpecializations] = useState<string[]>([]);
  const [isRecurring, setIsRecurring] = useState(true);

  const handleAddSchedule = () => {
    if (!doctor) return;

    const newSchedule: Schedule = {
      id: Date.now().toString(),
      doctorId: doctor.id,
      dayOfWeek: selectedDay,
      startTime,
      endTime,
      isRecurring,
      specializations: selectedSpecializations,
    };

    const updatedSchedules = [...doctor.schedule, newSchedule];
    const updatedDoctor = { ...doctor, schedule: updatedSchedules };
    updateDoctor(updatedDoctor);
  };

  const handleRemoveSchedule = (scheduleId: string) => {
    if (!doctor) return;

    const updatedSchedules = doctor.schedule.filter(s => s.id !== scheduleId);
    const updatedDoctor = { ...doctor, schedule: updatedSchedules };
    updateDoctor(updatedDoctor);
  };

  const toggleSpecialization = (specialization: string) => {
    if (selectedSpecializations.includes(specialization)) {
      setSelectedSpecializations(prev => prev.filter(s => s !== specialization));
    } else {
      setSelectedSpecializations(prev => [...prev, specialization]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="Add New Schedule" />
        <Card.Content>
          <View style={styles.section}>
            <Text variant="titleMedium">Day of Week</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daysContainer}>
              {DAYS.map((day, index) => (
                <Chip
                  key={day}
                  selected={selectedDay === index}
                  onPress={() => setSelectedDay(index)}
                  style={styles.dayChip}
                >
                  {day}
                </Chip>
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Time Range</Text>
            <View style={styles.timeContainer}>
              <TextInput
                label="Start Time"
                value={startTime}
                onChangeText={setStartTime}
                style={styles.timeInput}
              />
              <Text>to</Text>
              <TextInput
                label="End Time"
                value={endTime}
                onChangeText={setEndTime}
                style={styles.timeInput}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text variant="titleMedium">Specializations</Text>
            <View style={styles.specializationsContainer}>
              {DEFAULT_SPECIALIZATIONS.map(specialization => (
                <Chip
                  key={specialization}
                  selected={selectedSpecializations.includes(specialization)}
                  onPress={() => toggleSpecialization(specialization)}
                  style={styles.specializationChip}
                >
                  {specialization}
                </Chip>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Chip
              selected={isRecurring}
              onPress={() => setIsRecurring(!isRecurring)}
              style={styles.recurringChip}
            >
              Recurring Schedule
            </Chip>
          </View>

          <Button mode="contained" onPress={handleAddSchedule} style={styles.addButton}>
            Add Schedule
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Current Schedules" />
        <Card.Content>
          {doctor?.schedule.map(schedule => (
            <View key={schedule.id} style={styles.scheduleItem}>
              <View>
                <Text variant="titleMedium">{DAYS[schedule.dayOfWeek]}</Text>
                <Text>{`${schedule.startTime} - ${schedule.endTime}`}</Text>
                <View style={styles.scheduleSpecializations}>
                  {schedule.specializations.map(spec => (
                    <Chip key={spec} style={styles.miniChip}>
                      {spec}
                    </Chip>
                  ))}
                </View>
              </View>
              <Button
                mode="outlined"
                onPress={() => handleRemoveSchedule(schedule.id)}
                style={styles.removeButton}
              >
                Remove
              </Button>
            </View>
          ))}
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
  section: {
    marginBottom: 16,
  },
  daysContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  dayChip: {
    marginRight: 8,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  timeInput: {
    flex: 1,
    marginHorizontal: 8,
  },
  specializationsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  specializationChip: {
    margin: 4,
  },
  recurringChip: {
    alignSelf: 'flex-start',
  },
  addButton: {
    marginTop: 16,
  },
  scheduleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  scheduleSpecializations: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  miniChip: {
    margin: 2,
    height: 24,
  },
  removeButton: {
    marginLeft: 8,
  },
}); 