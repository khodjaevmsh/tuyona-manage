import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';

import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {COLORS, SIZES, width} from '@/theme/theme';

import Button from '@/components/Button/Button';
import GoBack from '@/components/GoBack/GoBack';
import {useNavigation} from '@react-navigation/native';

import {useAppDispatch} from '@/providers/redux/type';
import {loginAction} from '@/providers/redux/actions/loginAction';
import {ProfileNavigationProp} from '@/navigation/types';
import {useAppContext} from '@/providers/context/context';
import Layout from '@/components/Layout/Layout';
import Toast from 'react-native-toast-message';

import {setUser} from '@/providers/redux/slices/userSlice';
import Timer from './components/Timer';
import {useTranslation} from 'react-i18next';
import useTimerCount from './logic/useTimerCount.ts';
import {loginAuth} from './logic/loginAuth.ts';
import InputMask from '@/components/InputMask/InputMask';
import SmsInput from '@/components/Input/SmsImput';
import {smsVerificationCode} from "@/store/apis/sms/POST";

const LoginScreen = () => {
  const {t} = useTranslation();
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>('');
  const [smsCode, setSmsCode] = useState<string | undefined>('');
  const [loading, setLoading] = useState(false);
  const [isSms, setIsSms] = useState(false);

  const {count, startTimer, stopTimer, resetTimer, isTimerStarted} =
    useTimerCount();

  //
  const {setAccessToken, accessToken} = useAppContext();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<ProfileNavigationProp>();
  const dispatch = useAppDispatch();

  //USER LOGIN HANDLER
  const getVerification = async () => {
    if (loading) {
      return;
    }

    if (phoneNumber?.trim() === '') {
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('enterNumber'),
      });
      return;
    }

    setLoading(true);

    const data = {
      phoneNumber: `+998${phoneNumber}`,
    };

    //login
    const loginRequest = await dispatch(
      loginAction({
        data,
      }),
    );
    if (loginRequest.payload.status === 400) {
      Toast.show({
        type: 'error',
        text1: t('userAlreadyExist'),
        text2: loginRequest.payload.detail,
      });
      setLoading(false);
      return;
    }

    setIsSms(true);
    setLoading(false);
  };

  //getAuth

  const login = async () => {
    let login = await loginAuth(
      loading,
      setLoading,
      smsCode,
      `+998${phoneNumber}`,
      setAccessToken,
      setUser,
      dispatch,
    );
    if (login) {
      stopTimer();
      resetTimer();
      setIsSms(false);

      navigation.replace('MainProvider');
    } else {
      setLoading(false);
    }
  };

  const getVerificationCode = () => {
    smsVerificationCode(phoneNumber);
  };

  useEffect(() => {
    return () => {
      setIsSms(false);
    };
  }, [accessToken]);

  useEffect(() => {
    if (isSms && !loading) {
      startTimer();
    }
  }, [isSms, loading]);

  return (
    <KeyboardAvoidingView style={{flex: 1}} behavior="padding">
      <Layout isHeader={false}>
        <SafeAreaView style={styles.container}>
          {/* GO BACK */}

          <View style={styles.wrapper}>
            <Text style={styles.name}>{t('login')}</Text>
            {/* <Input
              type="phone-pad"
              placeholder={`${t('editPhoneNumber')}`}
              setValue={setPhoneNumber}
              inputLength={13}
            /> */}
            <InputMask setPhoneNumber={setPhoneNumber} />
          </View>
          <View style={styles.wrapper}>
            {isSms && (
              <SmsInput
                placeholder={`${t('enterSms')}`}
                setValue={setSmsCode}
                inputLength={4}
                type="numeric"
                smsInput
                getNewSms={getVerificationCode}
              />
            )}

            <Timer count={count} start={isTimerStarted} />
          </View>

          <Button
            textStyle={styles.textBtn}
            style={styles.btn}
            onPress={isSms ? login : getVerification}
            loading={loading}>
            {isSms ? `${t('loginBtn')}` : `${t('sendSms')}`}
          </Button>
        </SafeAreaView>
      </Layout>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: 'center',
  },
  name: {
    fontSize: SIZES.h4.md,
    fontWeight: '800',
    color: COLORS.blackColor,
    textAlign: 'center',
    marginBottom: 20,
  },
  wrapper: {
    paddingHorizontal: 8,
    marginBottom: 10,
  },
  account: {
    textAlign: 'center',
    color: COLORS.blackColor,
    fontSize: SIZES.small,
    fontWeight: '400',
  },
  registration: {
    textDecorationLine: 'underline',
    color: COLORS.blueColor,
  },
  or: {
    marginTop: 20,
  },
  btn: {
    alignSelf: 'center',
    width: width / 1.7,
    marginTop: 50,
    borderRadius: 8,
    borderWidth: 0,
    backgroundColor: COLORS.blueColor,
  },
  textBtn: {
    color: COLORS.mainColor,
    fontSize: SIZES.medium,
    fontWeight: '700',
  },
  goBack: {
    position: 'absolute',
    left: 8,
  },
});
