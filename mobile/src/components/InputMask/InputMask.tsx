import {StyleSheet, Text, View, ViewStyle} from 'react-native';
import React, {Dispatch, FC, SetStateAction, useEffect, useState} from 'react';
import MaskInput from 'react-native-mask-input';
import {COLORS, height} from '@/theme/theme';

interface Props {
  setPhoneNumber: Dispatch<SetStateAction<string | undefined>>;
  defaultValue: string | undefined;
  inputStyle?: ViewStyle;
  textStyle?: ViewStyle;
  editable?: boolean;
}

const InputMask: FC<Props> = ({
                                inputStyle,
                                textStyle,
                                setPhoneNumber,
                                defaultValue,
                                editable = true,
                              }) => {
  const [phone, setPhone] = useState('+(998) ' + defaultValue);
  useEffect(() => {
    if (defaultValue) {
      setPhone('998' + defaultValue);
    }
  }, [defaultValue]);

  return (
    <View style={[styles.container, inputStyle]}>
      <MaskInput
        value={phone}
        style={[styles.textInput, textStyle]}
        keyboardType="numeric"
        onChangeText={(masked, unmasked) => {
          setPhone(masked);
          setPhoneNumber(unmasked);
          // assuming you typed "9" all the way:
        }}
        placeholder="+(998) 99 999 99 99"
        editable={editable}
        mask={[
          '+',
          '(',
          '9',
          '9',
          '8',
          ')',
          ' ',
          /\d/,
          /\d/,
          ' ',
          /\d/,
          /\d/,
          /\d/,
          ' ',
          /\d/,
          /\d/,
          ' ',
          /\d/,
          /\d/,
        ]}
      />
    </View>
  );
};

export default InputMask;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 39,
    backgroundColor: COLORS.grayColor,

    paddingHorizontal: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textInput: {
    color: '#000',
    flex: 1,
  },
});
