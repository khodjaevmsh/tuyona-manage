import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {FC, useEffect, useState} from 'react';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {COLORS, SIZES, width} from '@/theme/theme';
import Button from '@/components/Button/Button';
import GoBack from '@/components/GoBack/GoBack';
import Input from '@/components/Input/Input';

import {useNavigation} from '@react-navigation/native';

import {useAppDispatch} from '@/providers/redux/type';
import {registerAction} from '@/providers/redux/actions/registerAction';
import {useAppContext} from '@/providers/context/context';
import {RegisterNavigationProp} from '@/navigation/types';
import Layout from '@/components/Layout/Layout';
import {useTranslation} from 'react-i18next';
import {loginAuth} from './logic/loginAuth.ts';
import {setUser} from '@/providers/redux/slices/userSlice';
import useTimerCount from './logic/useTimerCount.ts';
import Timer from './components/Timer';
import InputMask from '@/components/InputMask/InputMask';
import SmsInput from '@/components/Input/SmsImput';
import {smsVerificationCode} from "@/store/apis/sms/POST";

const RegisterScreen: FC = () => {
  const {t} = useTranslation();
  const [firstName, setFirstName] = useState<string | undefined>('');
  const [lastName, setLastName] = useState<string | undefined>('');
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>('');
  const [sms, setSms] = useState<string | undefined>('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);

  const [loading, setLoading] = useState(false);

  const insets = useSafeAreaInsets();
  const navigation = useNavigation<RegisterNavigationProp>();
  const dispatch = useAppDispatch();
  const {accessToken, setAccessToken} = useAppContext();
  const {count, startTimer, stopTimer, resetTimer, isTimerStarted} =
    useTimerCount();

  //go back login screen

  const loginScreenNavigationHandler = () => {
    navigation.goBack();
  };

  //REGISTRY
  const registerHandler = async () => {
    if (loading) {
      return;
    }
    setLoading(true);
    const data = {
      firstName,
      lastName,
      phoneNumber: `+998${phoneNumber}`,
    };

    const reg = await dispatch(registerAction({data}));

    if (reg.payload === undefined) {
      setLoading(false);
      return;
    }
    setIsRegistered(true);
    setIsDisabled(false);
    setLoading(false);
    startTimer();
  };

  const login = async () => {
    await loginAuth(
      loading,
      setLoading,
      sms,
      `+998${phoneNumber}`,
      setAccessToken,
      setUser,
      dispatch,
    );
    stopTimer();
    setLoading(false);
  };

  const getVerificationCode = () => {
    smsVerificationCode(phoneNumber);
  };

  //TODO timer
  const resetState = () => {
    setIsRegistered(false);
    setIsDisabled(true);
    setLoading(false);
    resetTimer();
  };

  //if access token !== null navigate to main screen
  useEffect(() => {
    if (accessToken !== null && accessToken !== undefined) {
      navigation.replace('Tab');
    }
  }, [accessToken]);

  return (
    <KeyboardAvoidingView style={{flex: 1}} behavior="padding">
      <Layout isHeader={false}>
        <SafeAreaView style={styles.container}>
          {/* Go Back */}
          <View
            style={[
              styles.goBack,
              {top: Platform.OS === 'ios' ? insets.top : 16},
            ]}>
            <GoBack onPress={loginScreenNavigationHandler} />
          </View>

          {/* INPUTS */}
          <View style={styles.wrapper}>
            <Text style={styles.name}>{t('register')}</Text>
            <Input
              disabled={isDisabled}
              placeholder={`${t('editName')}`}
              setValue={setFirstName}
            />
          </View>

          <View style={styles.wrapper}>
            <Input
              disabled={isDisabled}
              placeholder={`${t('editLastName')}`}
              setValue={setLastName}
            />
          </View>

          <View style={styles.wrapper}>
            <InputMask setPhoneNumber={setPhoneNumber} />
          </View>

          {isRegistered && (
            <View style={styles.wrapper}>
              <SmsInput
                placeholder={`${t('enterSms')}`}
                setValue={setSms}
                inputLength={4}
                smsInput
                type="numeric"
                getNewSms={getVerificationCode}
              />
            </View>
          )}

          {/* Login Option */}
          <View style={[styles.wrapper]}>
            <Text style={styles.account}>
              {t('haveAccount')}
              <Text
                style={styles.registration}
                onPress={loginScreenNavigationHandler}>
                {' '}
                {t('loginReg')}
              </Text>
            </Text>
          </View>

          {/* Button */}
          <Timer count={count} start={isTimerStarted} />

          <Button
            textStyle={styles.textBtn}
            style={styles.btn}
            onPress={!isRegistered ? registerHandler : login}
            loading={loading}>
            {!isRegistered ? t('register') : t('enterSms')}
          </Button>
          <View style={{height: 30, marginTop: 30}}>
            {isRegistered && (
              <Pressable
                onPress={resetState}
                hitSlop={{top: 10, right: 20, bottom: 10, left: 20}}>
                <Text style={{textAlign: 'center', color: COLORS.blueColor}}>
                  {t('Reset')}
                </Text>
              </Pressable>
            )}
          </View>
        </SafeAreaView>
      </Layout>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  goBack: {
    position: 'absolute',
    left: 8,
  },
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
});
