import {Dispatch, SetStateAction} from 'react';
import {BASE_URL} from '@/config';
import Toast from 'react-native-toast-message';
import {User} from '@/types/types.ts';
import {getUser} from '@/store/apis/getUserApi.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ActionCreatorWithPayload} from '@reduxjs/toolkit';
import {getToken} from "@/store/apis/devices/POST";
import {loginRequest} from "@/store/apis/login/POST/POST.ts";
import {t} from 'i18next'

export const loginAuth = async (
  loading: boolean,
  setLoading: Dispatch<SetStateAction<boolean>>,
  smsCode: string | undefined,
  phoneNumber: string | undefined,
  setAccessToken: Dispatch<SetStateAction<string | null>>,
  setUser: ActionCreatorWithPayload<User, 'user/setUser'>,
  dispatch: any,
) => {
  if (loading) {
    return false;
  }

  setLoading(true);
  try {
    const res = await loginRequest({phoneNumber, smsCode})

    if (!res!.ok) {
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('verificationCodeIncorrect'),
      });
      return res!.ok;
    }
    const token = await res!.json();

    if (!token?.access) {
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('throwNewError'),
      });
      return res!.ok;
    }
    console.log(res!.ok);

    const user: User | undefined = await getUser(token.access);
    if (user) {
      await AsyncStorage.setItem('refreshToken', token.refresh);
      setAccessToken(token.access);
      dispatch(setUser(user));
      await getToken(token.access);
    }
    return res!.ok
  } catch (error) {
    console.log(error, 'login');
    return false;
  }
};
