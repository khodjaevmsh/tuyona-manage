import AsyncStorage from '@react-native-async-storage/async-storage';
import i18next from 'i18next';
import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import messaging from '@react-native-firebase/messaging';
import {useDispatch} from 'react-redux';
import {serviceProvidersApi} from '@/services/slices/servicePorvider';
import Toast from 'react-native-toast-message';
import {useNotifications} from './useNotifications.tsx';
import {AppState} from 'react-native';
import {notificationSlice} from "@/services/slices/notificationSlice.ts";
import {useTranslation} from "react-i18next";
type AppContextType = {
  accessToken: unknown | string;
  setAccessToken: Dispatch<SetStateAction<string | null>>;
  language: string;
  setLanguage: Dispatch<SetStateAction<string>>;
  city: string | null;
  setCity: Dispatch<SetStateAction<string | null>>;
  providerId: string | null;
  setProviderId: Dispatch<SetStateAction<string | null>>;
};

const AppContext = createContext<AppContextType>({
  accessToken: null,
  setAccessToken: () => {},
  language: 'ru',
  setLanguage: () => {},
  city: null,
  setCity: () => {},
  providerId: null,
  setProviderId: () => {},
});

type TAppContextProvider = {
  children: ReactNode;
};

export const AppContextProvider = ({children}: TAppContextProvider) => {
  const {t} = useTranslation();
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>('ru');
  const [city, setCity] = useState<string | null>(null);
  const [providerId, setProviderId] = useState<string | null>(null);
  const {refetchNotification, markAsRead} = useNotifications();
  const dispatch = useDispatch();
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // HERE ADD NOTIFICATION
        notificationSlice.util?.invalidateTags(['Notification']);
      }

      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  //LANGUAGE
  useEffect(() => {
    (async () => {
      const isLanguage = await AsyncStorage.getItem('currentLanguage');
      if (!isLanguage) {
        i18next.changeLanguage('ru');
      } else {
        i18next.changeLanguage(isLanguage);
        setLanguage(isLanguage);
      }
      const currentCity = await AsyncStorage.getItem('currentCity');
      if (currentCity) {
        setCity(currentCity);
      }
      const subscription = AppState.addEventListener('change', nextAppState => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          notificationSlice.util?.invalidateTags(['Notification']);
          // HERE ADD NOTIFICATION
        }

        appState.current = nextAppState;
      });

      return () => {
        subscription.remove();
      };
    })();
  }, []);

  useEffect(() => {
    // Обработчик входящих сообщений при открытом приложении
    const unsubscribe = messaging().onMessage(async (remoteMessage: any) => {
      console.log(JSON.stringify(remoteMessage, 3));
      if (remoteMessage?.data?.type === 'application') {
        // refetchApplication();
        Toast.show({
          type: 'info',
          text1: t('Application'),
          text2: remoteMessage?.notification?.body,
        });
        dispatch(serviceProvidersApi.util.invalidateTags(['Applications']));
      }
      if (remoteMessage?.data?.type === 'event') {
        Toast.show({
          type: 'info',
          text1: t('Booking'),
          text2: remoteMessage?.notification?.body,
        });
        dispatch(serviceProvidersApi.util.invalidateTags(['Event']));
      }
      await refetchNotification();
    });

    // Очистка обработчика при размонтировании компонента
    return unsubscribe;
  }, []);
  return (
    <AppContext.Provider
      value={{
        accessToken,
        setAccessToken,
        language,
        setLanguage,
        city,
        setCity,
        providerId,
        setProviderId,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
