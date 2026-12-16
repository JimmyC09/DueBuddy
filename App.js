
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';

// Allow notifications while the app is open.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {

  async function scheduleTestNotification() {
    try {
      // Request notification permission.
      const { status } =
        await Notifications.requestPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permission required',
          'Please enable notifications to use DueBuddy.'
        );
        return;
      }

      // Schedule a notification in 10 seconds.
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Hey, bestie! 💜',
          body: "Your bills miss you. Let's not ignore them.",
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 10,
          repeats: false,
        },
      });

      Alert.alert(
        'Reminder scheduled!',
        'Your notification will arrive in 10 seconds.'
      );

    } catch (error) {
      Alert.alert('Error', error.message);
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.logo}>duebuddy.</Text>

      <Text style={styles.subtitle}>
        Being responsible looks good on you.
      </Text>

      <Pressable
        style={styles.button}
        onPress={scheduleTestNotification}
      >
        <Text style={styles.buttonText}>
          Send test notification
        </Text>
      </Pressable>

      <Text style={styles.caption}>
        CP3 — Notification Test
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#17131F',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    fontSize: 48,
    fontWeight: '800',
    color: '#C9AAFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#A79BB8',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#C9AAFF',
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: 18,
  },
  buttonText: {
    color: '#251638',
    fontSize: 16,
    fontWeight: '700',
  },
  caption: {
    color: '#A79BB8',
    marginTop: 24,
    fontSize: 12,
  },
});
