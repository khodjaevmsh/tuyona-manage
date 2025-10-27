import {createAsyncThunk} from '@reduxjs/toolkit';
import {User} from '@/types/types';
import {BASE_URL} from '@/config';
import Toast from 'react-native-toast-message';
import {getUser} from '@/store/apis/getUserApi.ts';
import {useTranslation} from "react-i18next";

interface IData {
  first_name?: string | undefined;
  last_name?: string | undefined;
  phone_number?: string | undefined;
  avatar?: string | undefined;
}

export const userEdit = createAsyncThunk(
  'editUser/ user',
  async ({data, token}: {data: IData; token: string}) => {
    const {t} = useTranslation();
    try {
      const result = await fetch(BASE_URL + '/users/me/', {
        method: 'PUT',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify(data),
      });

      if (!result) {
        throw new Error(t('throwNewError'));
      }

      await result.json();
      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('yourDataChanged'),
      });

      const user = await getUser(token);
      return user;
    } catch (error) {
      console.log('userAction | edit data', error);
    }
  },
);
