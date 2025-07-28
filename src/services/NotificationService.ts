import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { parseISO, addHours, differenceInSeconds } from 'date-fns';
import { Appointment } from '../types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export class NotificationService {
  static async registerForPushNotificationsAsync() {
    let token;

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        console.log('Failed to get push token for push notification!');
        return;
      }
      token = (await Notifications.getExpoPushTokenAsync()).data;
    } else {
      console.log('Must use physical device for Push Notifications');
    }

    return token;
  }

  static async scheduleAppointmentReminder(appointment: Appointment) {
    const appointmentDate = parseISO(appointment.dateTime);
    const reminderDate = addHours(appointmentDate, -24); // 24 hours before appointment
    const now = new Date();

    // Schedule notification only if the reminder time is in the future
    if (reminderDate > now) {
      const seconds = differenceInSeconds(reminderDate, now);
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Upcoming Appointment Reminder',
          body: `You have an appointment tomorrow at ${appointmentDate.toLocaleTimeString()}`,
          data: { appointmentId: appointment.id },
        },
        trigger: {
          seconds,
          type: 'timeInterval',
        },
      });
    }

    // Schedule a notification for 1 hour before the appointment
    const shortReminderDate = addHours(appointmentDate, -1);
    if (shortReminderDate > now) {
      const seconds = differenceInSeconds(shortReminderDate, now);
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Appointment Soon',
          body: `You have an appointment in 1 hour at ${appointmentDate.toLocaleTimeString()}`,
          data: { appointmentId: appointment.id },
        },
        trigger: {
          seconds,
          type: 'timeInterval',
        },
      });
    }
  }

  static async cancelAppointmentReminders(appointmentId: string) {
    const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
    for (const notification of scheduledNotifications) {
      if (notification.content.data?.appointmentId === appointmentId) {
        await Notifications.cancelScheduledNotificationAsync(notification.identifier);
      }
    }
  }
} 