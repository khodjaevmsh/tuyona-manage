import Toast from 'react-native-toast-message';
import {authApiController} from './@/controllers/authController/authApiController';
import {createAsyncThunk} from '@reduxjs/toolkit';
import {getUser} from '@/store/apis/getUserApi.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Dispatch, SetStateAction} from 'react';
import {User} from '@/types/types';
import {BASE_URL} from '@/config';
import {logOutUser} from '../slices/userSlice';

export interface ILoginAction {
  data: {
    phoneNumber: string | undefined;
  };
}

interface CustomError extends Error {
  message: string;
}

export const loginAction = createAsyncThunk(
  'user/login',
  async ({data}: ILoginAction, {rejectWithValue}) => {
    try {
      const login = await fetch(
        BASE_URL + '/partner-users/get-verification-code/',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone_number: data.phoneNumber,
          }),
        },
      );
      console.log({status: login.status})
      return {body: await login.json(), status: login.status};
    } catch (error) {
      const customError = error as CustomError;
      console.log('login user', customError.message);
      return rejectWithValue(customError.message);
    }
  },
);

export const deleteUserAction = createAsyncThunk(
  'delete/user',
  async (token: string | unknown, {rejectWithValue}) => {
    try {
      await fetch(BASE_URL + '/users/me/', {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
      });
    } catch (error) {
      const customError = error as CustomError;
      console.log('login user', customError.message);
      return rejectWithValue(customError.message);
    }
  },
);
