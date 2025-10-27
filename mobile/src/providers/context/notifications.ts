import messaging from "@react-native-firebase/messaging";
import AsyncStorage from "@react-native-async-storage/async-storage";

const NOTIFICATIONS_KEY = "notifications";

const setNotification = async (id: number, type: string) => {
  try {
    const storedNotifications = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
    const notifications = storedNotifications ? JSON.parse(storedNotifications) : [];

    const updated = {
      event: type === 'event' ? [...notifications.event, id] : [...notifications.event],
      application: type === 'application' ? [...notifications.application, id] : [...notifications.application],
    };

    await AsyncStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Ошибка сохранения уведомления:", error);
  }
};

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  await setNotification(remoteMessage?.data?.id, remoteMessage?.data?.type);
});
