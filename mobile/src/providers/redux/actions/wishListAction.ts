import {createAsyncThunk} from '@reduxjs/toolkit';
import {getMethodApi} from '@/store/apis/getMethodApi.ts';
import {postMethodApi} from '@/store/apis/postMethodApi.ts';
import {deleteMethod} from '@/store/apis/deleteMethodApi.ts';
import {BASE_URL} from '@/config';
import {t} from 'i18next'
//get wishlist
export const wishListAction = createAsyncThunk(
  'getWishList/user',
  async ({
    accessToken,
    language = 'ru',
  }: {
    accessToken: string;
    language: string;
  }) => {
    const wishList = await getMethodApi('/wishlist/', language, accessToken);
    if (!wishList) {
      throw new Error(t('throwNewError'));
    }
    return wishList;
  },
);
//add to wishList
export const addToWishList = createAsyncThunk(
  'addToWishList/user',
  async ({data, token}: {data: string; token: string}) => {
    const wishList = await postMethodApi('/wishlist/', data, token);
    if (!wishList) {
      throw new Error(t('throwNewError'));
    }
    return wishList;
  },
);

//remove from wishList
export const removeFromWishList = createAsyncThunk(
  'removeItem/wishList',
  async ({id, token}: {id: string; token: string}) => {
    const response = await postMethodApi(`/wishlist/`, id, token);
    if (!response) {
      throw new Error(t('throwNewError'));
    }

    return response;
  },
);
