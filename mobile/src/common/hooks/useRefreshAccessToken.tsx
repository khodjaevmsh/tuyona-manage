import {useEffect, useState} from 'react';
import {useAppContext} from '@/providers/context/context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useAppDispatch} from '@/providers/redux/type';
import {BASE_URL} from '@/config';
import {logOutUser, setUser} from '@/providers/redux/slices/userSlice';
import {getUser} from '@/store/apis/getUserApi.ts';
import useMainData from './useMainData';
import {refreshToken} from "@/store/apis/token/POST";

const useRefreshAccessToken = () => {
  const {setAccessToken, language} = useAppContext();
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);
  const {isDone, banners} = useMainData();

  useEffect(() => {
    (async () => {
      //check is refresh token in storage
      try {
        const isRefreshToken = await AsyncStorage.getItem('refreshToken');

        if (!isRefreshToken) {
          console.log('user not authorized');
          dispatch(logOutUser());
          return;
        }
        // //get refreshed token
        const getNewToken = await refreshToken({isRefreshToken})

        if (getNewToken!.status !== 200) {
          //ste user null user have to login or register
          await AsyncStorage.removeItem('refreshToken');
          dispatch(logOutUser());
          return;
        }
        //Get new access token
        const newToken = await getNewToken!.json();
        if (!newToken && !newToken.access) {
          console.log('user not authorized');
          dispatch(logOutUser());
          return;
        }

        //GET USER
        const isUser = await getUser(newToken?.access);
        if (!isUser) {
          console.log('user not authorized');
          dispatch(logOutUser());
          return;
        }
        //user
        dispatch(setUser(isUser));
        setAccessToken(newToken?.access);
        //get wishList
      } catch (error) {
        console.log('useRefreshToken error', error);
      } finally {
        setIsReady(true);
      }
    })();

    return () => {
      setIsReady(false);
    };
  }, []);

  return {isReady, isDone, banners};
};

export default useRefreshAccessToken;
