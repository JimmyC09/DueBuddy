
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@duebuddy_responsibilities';

// Load previously saved responsibilities.
export async function loadResponsibilities() {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Save responsibilities to the device.
export async function saveResponsibilities(responsibilities) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(responsibilities)
  );
}
