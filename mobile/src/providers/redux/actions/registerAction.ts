import {createAsyncThunk} from '@reduxjs/toolkit';
import {authApiController} from '@/controllers/authController/authApiController';
import Toast from 'react-native-toast-message';
import {getUser} from '@/store/apis/getUserApi.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Dispatch, SetStateAction} from 'react';
import {User} from '@/types/types';
import {useTranslation} from "react-i18next";

interface IRegisterAction {
  data: {
    phoneNumber: string | undefined;
    firstName: string | undefined;
    lastName: string | undefined;
  };
}

export const registerAction = createAsyncThunk(
  'register/user',
  async ({data}: IRegisterAction) => {
    const {t} = useTranslation();
    try {
      const isRegistered = await authApiController(
        '/users/register/',
        'POST',
        data,
      );

      if (
        isRegistered.first_name === undefined &&
        isRegistered.last_name === undefined
      ) {
        Toast.show({
          type: 'error',
          text1: t('error'),
          text2: isRegistered.phone_number[0],
        });
        return;
      }
      return isRegistered;
    } catch (error) {
      console.log('register user', error);
      return error;
    }
  },
);
