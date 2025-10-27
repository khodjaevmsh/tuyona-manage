import React from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  Pressable,
  ScrollView, Dimensions,
} from 'react-native';
import {Formik, FormikHelpers} from 'formik';
import * as Yup from 'yup';
import {COLORS, width} from '@/theme/theme.ts';

import {useEditServiceProvidersMutation} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal'
import {X} from 'react-native-feather'
import {t} from 'i18next'

interface FormValues {
  description_ru: string;
  description_uz: string;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  descRu?: string | null;
  descUz?: string | null;
  providerId: number;
}

const validationSchema = Yup.object().shape({
  description_ru: Yup.string().required(t('descriptionRussianRequired')),
  description_uz: Yup.string().required(t('descriptionUzbekRequired')),
});

const {height} = Dimensions.get('window')

const ProviderDecription: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  descRu,
  descUz,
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
          description_ru: values.description_ru,
          description_uz: values.description_uz,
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
    onClose();
  };

  return (
      <View>
        <Modal isVisible={visible} onBackdropPress={onClose} onSwipeComplete={onClose} swipeDirection='down' style={styles.modal}>
        <View style={styles.modalContent}>
            <ScrollView>
                <View style={styles.modalHeaderContainer}>
                  <X width={32} height={32} color={'#fff'}/>
                  <Text style={[styles.title, {color: '#000'}]}>
                    {descRu || descUz ? t('editDescription') : t('addDescription')}
                  </Text>
                  <Pressable onPress={onClose}>
                    <X width={32} height={32}/>
                  </Pressable>
                </View>
                <Formik
                  initialValues={{
                    description_ru: descRu || '',
                    description_uz: descUz || '',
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
                            <Text style={styles.inputLabel}>{t('descriptionProvider')} (RU):</Text>
                            <TextInput
                              style={styles.input}
                              onChangeText={handleChange('description_ru')}
                              onBlur={handleBlur('description_ru')}
                              value={values.description_ru}
                              multiline={true}
                            />
                            {touched.description_ru && errors.description_ru && (
                              <Text style={styles.errorText}>
                                {errors.description_ru}
                              </Text>
                            )}
                          </View>
                          <View>
                            <Text style={styles.inputLabel}>{t('descriptionProvider')} (UZ):</Text>
                            <TextInput
                              style={styles.input}
                              onChangeText={handleChange('description_uz')}
                              onBlur={handleBlur('description_uz')}
                              value={values.description_uz}
                              multiline={true}
                            />
                            {touched.description_uz && errors.description_uz && (
                              <Text style={styles.errorText}>
                                {errors.description_uz}
                              </Text>
                            )}
                          </View>

                          {/* <View>
                            <Text style={styles.inputLabel}>Имя:</Text>
                            <TextInput
                              style={styles.input}
                              onChangeText={handleChange('position')}
                              onBlur={handleBlur('position')}
                              // value={values.position}
                            />
                            {touched.position && errors.position && (
                              <Text style={styles.errorText}>
                                {errors.position}
                              </Text>
                            )}
                          </View> */}
                        </View>

                        {(touched.description_ru && errors.description_ru) ||
                          (touched.description_uz && errors.description_uz && (
                            <Text style={styles.errorText}>
                              {errors.description_ru || errors.description_uz}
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
    flex: 1,
    backgroundColor: COLORS.redColor,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 16,
  },
});

export default ProviderDecription;
