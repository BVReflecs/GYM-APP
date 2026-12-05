import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';

/**
 * Local notification for the end of a rest period, so the user is alerted
 * even with the phone locked or the app in the background.
 */
let scheduledId: string | null = null;
let permission: boolean | null = null;

export function configureNotifications() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      // In the foreground the in-app banner + vibration already alert the user.
      shouldShowBanner: false,
      shouldShowList: false,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('rest', {
      name: 'Descanso entre series',
      importance: AndroidImportance.HIGH,
      vibrationPattern: [0, 300, 150, 300],
      sound: 'default',
    }).catch(() => {});
  }
}

async function ensurePermission(): Promise<boolean> {
  if (permission !== null) return permission;
  try {
    const current = await Notifications.getPermissionsAsync();
    permission = current.granted || (await Notifications.requestPermissionsAsync()).granted;
  } catch {
    permission = false;
  }
  return permission;
}

export async function cancelRestNotification(): Promise<void> {
  const id = scheduledId;
  scheduledId = null;
  if (id) await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
}

/** (Re)schedule the "rest over" alert for the absolute time `endsAt`. */
export async function scheduleRestNotification(endsAt: number, exerciseName?: string): Promise<void> {
  await cancelRestNotification();
  const seconds = Math.round((endsAt - Date.now()) / 1000);
  if (seconds < 1 || !(await ensurePermission())) return;
  try {
    scheduledId = await Notifications.scheduleNotificationAsync({
      content: {
        title: '⏱️ ¡Descanso terminado!',
        body: exerciseName ? `Siguiente serie: ${exerciseName}` : 'Hora de la siguiente serie 💪',
        sound: 'default',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds,
        channelId: 'rest',
      },
    });
  } catch (e) {
    console.warn('Could not schedule rest notification', e);
  }
}
