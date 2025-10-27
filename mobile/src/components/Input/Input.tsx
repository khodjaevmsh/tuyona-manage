import {
  StyleSheet,
  Pressable,
  TextInput,
  View,
  ViewStyle,
  KeyboardTypeOptions,
} from 'react-native';

import React, {
  Dispatch,
  FC,
  RefObject,
  SetStateAction,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';
import {COLORS, height} from '@/theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import useAuth from '@/common/hooks/useAuth';

interface IInput {
  placeholder: string;
  setValue?: Dispatch<SetStateAction<string | undefined>>;
  value?: string | undefined;
  inputStyle?: ViewStyle;
  isPass?: boolean;
  type?: KeyboardTypeOptions | undefined;
  inputLength?: number | undefined;
  disabled?: boolean;
  smsInput?: boolean;
  getNewSms?: () => void;
}

const Input: FC<IInput> = ({
  placeholder,
  setValue,
  value,
  inputStyle,
  isPass,
  type = 'default',
  inputLength,
  disabled = true,
  smsInput,
}) => {
  const {disableSecuredInput, isSecured} = useAuth();
  const inputRef = useRef<TextInput>(null);
  //TODO FOR SMS AUTOFOCUS
  // useLayoutEffect(() => {
  //   inputRef.current?.focus();
  // }, []);

  return (
    <View style={[styles.container, inputStyle]}>
      <TextInput
        ref={inputRef}
        editable={disabled}
        placeholder={placeholder}
        secureTextEntry={isPass ? isSecured : undefined}
        onChangeText={setValue}
        style={styles.textInput}
        value={value}
        keyboardType={type}
        maxLength={inputLength ? inputLength : undefined}
        placeholderTextColor={COLORS.lightGray}
      />

      <View style={{position: 'absolute', right: 10}}>
        {smsInput && (
          <Pressable>
            <Ionicons name="reload-circle" color={COLORS.blueColor} size={30} />
          </Pressable>
        )}
      </View>

      {isPass && (
        <Pressable onPress={disableSecuredInput}>
          {isSecured ? (
            <Ionicons name="eye-off" color={COLORS.lightGray} size={20} />
          ) : (
            <Ionicons name="eye" color={COLORS.lightGray} size={20} />
          )}
        </Pressable>
      )}
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: height / 16,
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
