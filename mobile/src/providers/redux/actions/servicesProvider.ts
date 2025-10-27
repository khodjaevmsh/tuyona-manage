import {createAsyncThunk} from '@reduxjs/toolkit';
import {getMethodApi} from '@/store/apis/getMethodApi.ts';
import {t} from 'i18next'

export const getServices = createAsyncThunk(
  'get/serviceProvider',
  async ({language = 'ru'}: {language: string}) => {
    //MAP request
    try {
      const result = await getMethodApi('/service-providers/', language);
      if (!result) {
        throw new Error(t('throwNewError'));
      }
      return result;
    } catch (error) {
      console.log('get serviceProvider', error);
    }
  },
);
