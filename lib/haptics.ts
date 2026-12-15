import * as Haptics from 'expo-haptics';

// Haptics are a bonus: a device without them must not raise an error.
const ignore = () => {};

export function successHaptic() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignore);
}

export function warningHaptic() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(ignore);
}

export function selectionHaptic() {
  Haptics.selectionAsync().catch(ignore);
}
