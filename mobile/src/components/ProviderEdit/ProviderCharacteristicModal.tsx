import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView, Dimensions,
} from 'react-native';
import {Formik, FormikHelpers} from 'formik';
import * as Yup from 'yup';
import {COLORS} from '@/theme/theme.ts';
import {useEditServiceProvidersCharacteristicsMutation} from '@/services/slices/servicePorvider.ts';
import RNPickerSelect from 'react-native-picker-select';
import Charactiristick from '../Charactiristick/Characteristic.tsx';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import {X} from "react-native-feather";

interface FormValues {
  value: string | number;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  characteristic?: any | null;
  providerId: number;
}

const validationSchema = Yup.object().shape({
  value: Yup.string().optional(),
});

const {height} = Dimensions.get('window')

const ProviderCharacteristicModal: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  characteristic,
  providerId,
}) => {
  const {accessToken, language} = useAppContext();
  const {t} = useTranslation();

  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  useEffect(() => {
    if (
      characteristic?.characteristic?.characteristic_type === 'MULTI_CHOICE'
    ) {
      let values = characteristic?.char_value;
      if (values.toString() === 'None' || values.toString() === '') {
        setSelectedItems([])
        return;
      }
      setSelectedItems(
        values.split(', ')?.map((val: any) => ({value: val, label: val})),
      );
    }
  }, [characteristic]);

  const changeMultiSelectHandler = (value: any) => {
    if (selectedItems?.find((item: any) => item.value === value.value)) {
      setSelectedItems(prevState =>
        prevState.filter((item: any) => item.value !== value.value && value.value.toString() !== 'None'),
      );
    } else setSelectedItems([...selectedItems, value]);
  };

  const [editServiceProvidersCharacteristics, {isLoading}] =
    useEditServiceProvidersCharacteristicsMutation();

  const handleFormSubmit = (
    values: FormValues,
    {resetForm}: FormikHelpers<FormValues>,
  ) => {
    console.log(selectedItems, 'selectedItems')
    console.log({
      body: {
        value:
          characteristic?.characteristic?.characteristic_type === 'MULTI_CHOICE'
            ? selectedItems?.flatMap((item: any) => item.value).join(', ')
            : values.value,
      },
      id: providerId,
      characteristicId: characteristic.id,
      token: accessToken,
    })
    editServiceProvidersCharacteristics({
      body: {
        value:
          characteristic?.characteristic?.characteristic_type === 'MULTI_CHOICE'
            ? selectedItems?.flatMap((item: any) => item.value).join(', ')
            : values.value,
      },
      id: providerId,
      characteristicId: characteristic.id,
      token: accessToken,
    })
      .unwrap()
      .then(() => {
        Toast.show({
          type: 'success',
          text1: t('Successfully'),
          text2: t('yourDataChanged'),
        });
      })
      .catch(error => {
        console.log(error);
      });
    resetForm();
    onClose();
  };

  return (
     <View>
      <Modal isVisible={visible} onBackdropPress={onClose} onSwipeComplete={onClose} swipeDirection='down' style={styles.modal}>
        <View style={styles.modalContent}>
        <ScrollView contentContainerStyle={{paddingBottom: 24}}>
            <View style={styles.modalHeaderContainer}>
              <X width={32} height={32} color={'#fff'}/>
              <Text style={[styles.title, {color: '#000'}]}>
                {characteristic ? t('changeCharacteristic') : t('createCharacteristic')}
              </Text>
              <Pressable onPress={onClose}>
                <X width={32} height={32}/>
              </Pressable>
            </View>
            <Formik
              initialValues={{
                value: characteristic?.char_value || '',
              }}
              validationSchema={validationSchema}
              onSubmit={handleFormSubmit}>
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue,
                values,
                errors,
                touched,
              }) => (
                <>
                  <View style={{gap: 10}}>
                    <View style={styles.formContainer}>
                      <Charactiristick
                        serviceProvider={characteristic}
                        index={0}
                        length={10}
                        isShortInfo
                      />
                      <View>
                        <Text style={styles.inputLabel}>{t('value')}:</Text>
                        {characteristic?.characteristic?.characteristic_type ===
                        'NUMBER' ? (
                          <>
                            <TextInput
                              style={styles.input}
                              keyboardType="numeric"
                              onChangeText={handleChange('value')}
                              onBlur={handleBlur('value')}
                              value={values.value}
                            />
                            {touched.value && errors.value && (
                              <Text style={styles.errorText}>
                                {errors.value}
                              </Text>
                            )}
                          </>
                        ) : characteristic?.characteristic
                            ?.characteristic_type === 'CHOICE' ? (
                          <>
                            <View style={styles.multiSelectContainer}>
                              {characteristic?.characteristic?.options?.map(
                                (option: any) => (
                                  <Pressable
                                    key={option.id}
                                    style={
                                      values.value === option.value
                                        ? styles.multiSelectSelectedOption
                                        : styles.multiSelectOption
                                    }
                                    onPress={() =>
                                      setFieldValue('value', option.value)
                                    }>
                                    <Text
                                      style={
                                        values.value === option.value
                                          ? styles.multiSelectSelectedOptionText
                                          : styles.multiSelectOptionText
                                      }>
                                      {option.title_ru}
                                    </Text>
                                  </Pressable>
                                ),
                              )}
                            </View>
                            {touched.value && errors.value && (
                              <Text style={styles.errorText}>
                                {errors.value}
                              </Text>
                            )}
                          </>
                        ) : characteristic?.characteristic
                            ?.characteristic_type === 'MULTI_CHOICE' ? (
                          <>
                            {console.log(characteristic?.characteristic?.options)}
                            <View style={styles.multiSelectContainer}>
                              {characteristic?.characteristic?.options?.map(
                                (option: any) => (
                                  <Pressable
                                    key={option.id}
                                    style={
                                      selectedItems?.find(
                                        (item: any) =>
                                          item.value === option.value,
                                      )
                                        ? styles.multiSelectSelectedOption
                                        : styles.multiSelectOption
                                    }
                                    onPress={() =>
                                      changeMultiSelectHandler(option)
                                    }>
                                    <Text
                                      style={
                                        selectedItems?.find(
                                          (item: any) =>
                                            item.value === option.value,
                                        )
                                          ? styles.multiSelectSelectedOptionText
                                          : styles.multiSelectOptionText
                                      }>
                                      {}
                                      {option[language === 'ru' ? 'title_ru' : 'title_uz']}
                                    </Text>
                                  </Pressable>
                                ),
                              )}
                            </View>
                            {touched.value && errors.value && (
                              <Text style={styles.errorText}>
                                {errors.value}
                              </Text>
                            )}
                          </>
                        ) : (
                          <>
                            <View style={styles.multiSelectContainer}>
                              <Pressable
                                style={
                                  values.value === '+'
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => setFieldValue('value', '+')}>
                                <Text
                                  style={
                                    values.value === '+'
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                  {t('yes')}
                                </Text>
                              </Pressable>
                              <Pressable
                                style={
                                  values.value === '-'
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => setFieldValue('value', '-')}>
                                <Text
                                  style={
                                    values.value === '-'
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                  {t('no')}
                                </Text>
                              </Pressable>
                            </View>
                            {touched.value && errors.value && (
                              <Text style={styles.errorText}>
                                {errors.value}
                              </Text>
                            )}
                          </>
                        )}
                      </View>
                    </View>
                  </View>
                  <Pressable
                    style={styles.submitButton}
                    onPress={event => {
                      event.stopPropagation();
                      handleSubmit();
                    }}>
                    <Text style={styles.title}>{t('saveBtn')}</Text>
                  </Pressable>
                </>
              )}
            </Formik>
        </ScrollView>
        </View>
      </Modal>
     </View>
  );
};

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end'
  },
  modalContent: {
    maxHeight: height * 0.9,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20
  },
  modalHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.mainColor,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.redColor,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  inputLabel: {
    color: COLORS.greenColor,
  },
  multiSelectContainer: {
    paddingVertical: 20,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 5,
  },
  multiSelectSelectedOption: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderColor: COLORS.redColor,
    borderWidth: 2,
    backgroundColor: COLORS.redColor,
  },
  multiSelectSelectedOptionText: {
    color: COLORS.mainColor,
  },
  multiSelectOption: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderColor: COLORS.redColor,
    borderWidth: 2,
    backgroundColor: COLORS.mainColor,
  },
  multiSelectOptionText: {
    color: COLORS.redColor,
  },
  photoButton: {
    backgroundColor: '#fff',
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 10,
  },
  submitButton: {
    backgroundColor: COLORS.redColor,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 16,
  },
});

export default ProviderCharacteristicModal;
