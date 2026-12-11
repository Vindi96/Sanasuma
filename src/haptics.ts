import * as Haptics from 'expo-haptics';

const safe = (p: Promise<void>) => p.catch(() => {});

export const tap = () => safe(Haptics.selectionAsync());
export const soft = () => safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft));
export const light = () => safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
export const medium = () => safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium));
export const success = () => safe(Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
