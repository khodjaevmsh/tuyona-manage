import {StyleSheet, TextInput, TouchableOpacity, View} from 'react-native';
import React, {Dispatch, FC} from 'react';
import {COLORS, SIZES} from '@/theme/theme';
import {SVGs} from "@shared/SVGs.tsx";

import AntDesign from 'react-native-vector-icons/AntDesign';
import {useTranslation} from 'react-i18next';

interface Props {
  setAction: Dispatch<React.SetStateAction<string>>;
  onPress: () => void;
  value?: string;
  done: 'done';
}

const Search: FC<Props> = ({setAction, onPress, value, done}) => {
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <View style={styles.search}>
        <View style={styles.left}>
          <SVGs.SearchIcon />
          <TextInput
            placeholder={t('search')}
            style={styles.input}
            onChangeText={setAction}
            autoCapitalize="none"
            value={value}
            returnKeyType={done}
          />
        </View>

        <TouchableOpacity
          onPress={onPress}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <AntDesign name="right" color={COLORS.redColor} size={24} />
        </TouchableOpacity>

        {/* <MicIcon /> */}
      </View>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  search: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLORS.mainColor,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
    flex: 1,
  },
  input: {
    flex: 1,
    fontSize: SIZES.medium,
    color: COLORS.blackColor,
    height: 40,
    width: '100%',
  },
});
