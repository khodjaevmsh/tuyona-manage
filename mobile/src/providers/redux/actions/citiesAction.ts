import {createAsyncThunk} from '@reduxjs/toolkit/react';
import {getMethodApi} from '@/store/apis/getMethodApi.ts';

export const getFilteredList = createAsyncThunk(
  'getCities/cities',
  async ({language}: {language: string}) => {
    try {
      const cities = await getMethodApi('/cities/', language);
      return cities;
    } catch (e) {
      console.log(e, 'get cities');
    }
  },
);
