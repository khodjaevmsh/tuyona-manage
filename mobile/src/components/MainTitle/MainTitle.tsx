import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {COLORS, SIZES} from '@/theme/theme';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';

interface ITitle {
  title: string;
  id?: number;
}

const MainTitle = ({title, id}: ITitle) => {
  // const navigation = useNavigation<any>();
  // const getCategoryProvider = (id: number, title: string) => {
  //   navigation.navigate('ServiceList', {title, filterId: id});
  // };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default MainTitle;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 8,
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  title: {
    fontSize: SIZES.h4.lg,
    fontWeight: '400',
    color: COLORS.blackColor,
  },
});
