import {createAsyncThunk} from '@reduxjs/toolkit';
import {getMethodApi} from '@/store/apis/getMethodApi.ts';
import {t} from 'i18next'

export const bannerAction = createAsyncThunk(
  'getBanner/banner',
  async ({language = 'ru'}: {language: string}) => {
    const banners = await getMethodApi('/banners/', language);
    if (!banners) {
      throw new Error(t('throwNewError'));
    }

    return banners;
  },
);
