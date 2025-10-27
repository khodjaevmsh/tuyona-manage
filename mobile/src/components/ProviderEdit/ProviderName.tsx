import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  Dimensions
} from 'react-native';
import {Formik, FieldInputProps, FormikHelpers} from 'formik';
import * as Yup from 'yup';
import {COLORS, width} from '@/theme/theme.ts';
import {t} from 'i18next'

import {useEditServiceProvidersMutation} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';
import Modal from "react-native-modal";
import {X} from 'react-native-feather'

const {height} = Dimensions.get('window')

interface FormValues {
  name_ru: string;
  name_uz: string;
}

interface ModalFormProps {
  nameModalOpen: boolean;
  setNameModalOpen: (value: boolean) => void;
  nameRu?: string | null;
  nameUz?: string | null;
  providerId: number;
}

const validationSchema = Yup.object().shape({
  name_ru: Yup.string().required(t('titleRussianRequired')),
  name_uz: Yup.string().required(t('titleUzbekRequired')),
});

const ProviderName: React.FC<ModalFormProps> = ({
  nameModalOpen,
  setNameModalOpen,
  nameRu,
  nameUz,
  providerId,
}) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();

  const [editServiceProviders, {isLoading}] = useEditServiceProvidersMutation();

  const handleFormSubmit = (
    values: FormValues,
    {resetForm}: FormikHelpers<FormValues>,
  ) => {
    if (values) {
      editServiceProviders({
        body: {
          name_uz: values.name_uz,
          name_ru: values.name_ru,
        },
        id: providerId,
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
    }
    resetForm();
    setNameModalOpen(false)
  };

  return (
     <View>
      <Modal isVisible={nameModalOpen} onBackdropPress={() => setNameModalOpen(false)} onSwipeComplete={() => setNameModalOpen(false)} swipeDirection='down' style={styles.modal}>
        <View style={styles.modalContent}>
        <ScrollView contentContainerStyle={{paddingBottom: 24}}>
            <View style={styles.modalHeaderContainer}>
              <X width={32} height={32} color={'#fff'}/>
              <Text style={[styles.title, {color: '#000'}]}>{t('editName')}</Text>
              <Pressable onPress={() => setNameModalOpen(false)}>
                <X width={32} height={32}/>
              </Pressable>
            </View>
            <Formik
              initialValues={{
                name_ru: nameRu || '',
                name_uz: nameUz || '',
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
                      <View>
                        <Text style={styles.inputLabel}>{t('editName')} (RU):</Text>
                        <TextInput
                          style={styles.input}
                          onChangeText={handleChange('name_ru')}
                          onBlur={handleBlur('name_ru')}
                          value={values.name_ru}
                        />
                        {touched.name_ru && errors.name_ru && (
                          <Text style={styles.errorText}>{errors.name_ru}</Text>
                        )}
                      </View>
                      <View>
                        <Text style={styles.inputLabel}>{t('editName')} (UZ):</Text>
                        <TextInput
                          style={styles.input}
                          onChangeText={handleChange('name_uz')}
                          onBlur={handleBlur('name_uz')}
                          value={values.name_uz}
                        />
                        {touched.name_uz && errors.name_uz && (
                          <Text style={styles.errorText}>{errors.name_uz}</Text>
                        )}
                      </View>
                    </View>

                    {(touched.name_ru && errors.name_ru) ||
                      (touched.name_uz && errors.name_uz && (
                        <Text style={styles.errorText}>
                          {errors.name_ru || errors.name_ru}
                        </Text>
                      ))}
                  </View>
                  <View
                    style={{display: 'flex', flexDirection: 'row', gap: 10}}>
                    <Pressable
                      style={{
                        ...styles.submitButton,
                        backgroundColor: COLORS.greenColor,
                      }}
                      onPress={handleSubmit as any}>
                      <Text style={styles.title}>{t('saveBtn')}</Text>
                    </Pressable>
                  </View>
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
    minHeight: height * 0.4,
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
    justifyContent: 'space-between',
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
    flex: 1,
    backgroundColor: COLORS.redColor,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 16,
  },
});

export default ProviderName;
