import {StyleSheet, Text, View, ViewStyle} from 'react-native';
import React, {Dispatch, FC, SetStateAction, useEffect, useState} from 'react';
import MaskInput from 'react-native-mask-input';
import {COLORS, height} from '@/theme/theme';

interface Props {
  setCardNumber: Dispatch<SetStateAction<string | undefined>>;
  defaultValue: string | undefined;
  inputStyle?: ViewStyle;
}

const InputCardMask: FC<Props> = ({
  inputStyle,
  setCardNumber,
  defaultValue,
}) => {
  const [phone, setPhone] = useState(defaultValue);
  useEffect(() => {
    if (defaultValue) {
      setPhone(defaultValue);
    }
  }, [defaultValue]);

  return (
    <View style={[styles.container, inputStyle]}>
      <MaskInput
        value={phone}
        style={styles.textInput}
        keyboardType="numeric"
        onChangeText={(masked, unmasked) => {
          setPhone(masked);
          setCardNumber(unmasked);
          // assuming you typed "9" all the way:
        }}
        placeholder="0000 0000 0000 0000"
        mask={[
          /\d/,
          /\d/,
          /\d/,
          /\d/,
          ' ',
          /\d/,
          /\d/,
          /\d/,
          /\d/,
          ' ',
          /\d/,
          /\d/,
          /\d/,
          /\d/,
          ' ',
          /\d/,
          /\d/,
          /\d/,
          /\d/,
        ]}
      />
    </View>
  );
};

export default InputCardMask;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textInput: {
    color: '#fff',
    fontSize: 24,
    flex: 1,
    paddingBottom: 0,
    marginBottom: 0,
  },
});
