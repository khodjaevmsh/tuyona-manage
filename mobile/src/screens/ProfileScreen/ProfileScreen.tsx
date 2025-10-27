import {Platform, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {COLORS, SIZES, height} from '@/theme/theme';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Button from '@/components/Button/Button';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {useAppSelector} from '@/providers/redux/type';
import {useAppContext} from '@/providers/context/context';
import UserProfileScreen from './UserProfileScreen';
import {SettingsNavigationProp} from '@/navigation/types';
import Layout from '@/components/Layout/Layout';
import {useTranslation} from 'react-i18next';

const ProfileScreen = () => {
  const {t} = useTranslation();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<SettingsNavigationProp>();
  const {accessToken} = useAppContext();
  const {user} = useAppSelector(state => state.user);

  //NAVIGATE TO LOGIN SCREEN
  const loginUserHandler = () => {
    navigation.dispatch(
      CommonActions.navigate({
        name: 'Login',
      }),
    );
  };

  if (user && accessToken) {
    return <UserProfileScreen />;
  }

  return (
    <Layout>
      {/* header */}
      <View
        style={[
          styles.header,
          {paddingTop: Platform.OS === 'ios' ? insets.top : 20},
        ]}>
        <Text style={styles.title}>{t('enter')}</Text>
        <Text style={styles.subTitle}>{t('infoToEnter')}</Text>
        <Button
          style={styles.btnCustom}
          textStyle={styles.textBtn}
          onPress={loginUserHandler}>
          {t('regOrEnter')}
        </Button>
      </View>
      {/* BODY */}
    </Layout>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: height / 4,
    backgroundColor: COLORS.mainColor,
    borderBottomStartRadius: 16,
    borderBottomEndRadius: 16,
    padding: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: SIZES.h4.md,
    color: COLORS.blackColor,
    fontWeight: '600',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: SIZES.small,
    color: COLORS.blackColor,
    fontWeight: '300',
    textAlign: 'center',
    marginTop: 16,
  },
  btnCustom: {
    marginTop: 'auto',
    borderRadius: 10,
    borderWidth: 0,
    backgroundColor: COLORS.blueColor,
    width: '100%',
  },
  textBtn: {
    color: COLORS.mainColor,
    fontSize: SIZES.medium,
    fontWeight: '400',
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.mainColor,
    borderTopEndRadius: 16,
    borderTopStartRadius: 16,
    padding: 20,
  },
});
