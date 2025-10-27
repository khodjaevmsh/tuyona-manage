import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useAppContext} from '@/providers/context/context';
import i18next from 'i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS} from '@/theme/theme';
import Layout from '@/components/Layout/Layout';
import GoBack from '@/components/GoBack/GoBack';
import {useNavigation} from '@react-navigation/native';

const ChangeLanguage = () => {
  const {language, setLanguage} = useAppContext();

  //change Language
  const changeLang = async (lang: string) => {
    if (language.toLowerCase() === lang.toLowerCase()) {
      return;
    }
    setLanguage(lang);
    i18next.changeLanguage(lang);
    await AsyncStorage.setItem('currentLanguage', lang);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={{
          backgroundColor: language === 'ru' ? COLORS.blueColor : 'transparent',
          padding: 10,
          borderRadius: 4,
        }}
        onPress={() => changeLang('ru')}>
        <Text
          style={{
            color: language === 'ru' ? COLORS.mainColor : COLORS.blackColor,
          }}>
          Ru
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          backgroundColor: language === 'uz' ? COLORS.redColor : 'transparent',
          padding: 10,
          borderRadius: 4,
        }}
        onPress={() => changeLang('uz')}>
        <Text
          style={{
            color: language === 'uz' ? COLORS.mainColor : COLORS.blackColor,
          }}>
          Uz
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ChangeLanguage;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    columnGap: 20,
    paddingBottom: 100,
  },
  text: {
    color: COLORS.mainColor,
  },
});
