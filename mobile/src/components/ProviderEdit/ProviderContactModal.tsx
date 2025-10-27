import React, {useEffect, useState} from 'react';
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
import {COLORS} from '@/theme/theme.ts';
import {
  useAddServiceProvidersContactsMutation,
  useDeleteServiceProvidersContactsMutation,
  useEditServiceProvidersContactsMutation,
  useGetContactTemplatesQuery,
} from '@/services/slices/servicePorvider.ts';
import RNPickerSelect from 'react-native-picker-select';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import {X} from "react-native-feather";
import {t} from 'i18next'

const {height} = Dimensions.get('window')

interface FormValues {
  link: string;
  logo: string;
  position: number;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  contact?: any | null;
  providerId: number;
}

const validationSchema = Yup.object().shape({
  link: Yup.string().required(t('linkRequired')),
  logo: Yup.string().required(t('iconRequired')),
  position: Yup.number().required(t('positionRequired')),
});

const ProviderContactModalForm: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  contact,
  providerId,
}) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  useEffect(() => {
    setPhotoUri(contact?.logo);
  }, [contact]);
  const [addServiceProvidersContacts, {}] =
    useAddServiceProvidersContactsMutation();
  const [editServiceProvidersContacts, {}] =
    useEditServiceProvidersContactsMutation();
  const [deleteServiceProvidersContacts, {}] =
    useDeleteServiceProvidersContactsMutation();

  const {data: contactTemplates, isLoading: contactTemplateLodaing} =
    useGetContactTemplatesQuery({token: accessToken});

  const deleteHandler = () => {
    deleteServiceProvidersContacts({
      id: providerId,
      token: accessToken,
      contactId: contact.id,
    })
      .unwrap()
      .then(() => {
        Toast.show({
          type: 'success',
          text1: t('Successfully'),
          text2: t('yourDataChanged'),
        });
        onClose();
      })
      .catch(error => {
        console.log(error);
      });
  };

  const handleFormSubmit = (
    values: FormValues,
    {resetForm}: FormikHelpers<FormValues>,
  ) => {
    if (contact) {
      editServiceProvidersContacts({
        body: {
          link: values.link,
          logo: values.logo,
          position: values.position,
        },
        id: providerId,
        token: accessToken,
        contactId: contact.id,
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
    }
    addServiceProvidersContacts({
      body: {
        link: values.link,
        logo: values.logo,
        position: values.position,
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
              <Text style={[styles.title, {color: '#000'}]}>{contact ? t('editContact') : t('createContact')}</Text>
              <Pressable onPress={onClose}>
                <X width={32} height={32}/>
              </Pressable>
            </View>
            <Formik
              initialValues={{
                link: contact?.link || '',
                logo: contact?.logo_id,
                position: contact?.position || 100,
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
                        <Text style={styles.inputLabel}>{t('link')}:</Text>
                        <TextInput
                          style={[styles.input, {height: 40}]}
                          onChangeText={handleChange('link')}
                          onBlur={handleBlur('link')}
                          keyboardType={'url'}
                          value={values.link}
                        />
                        {touched.link && errors.link && (
                          <Text style={styles.errorText}>{errors.link}</Text>
                        )}
                      </View>
                      <View>
                        <Text style={styles.inputLabel}>{t('position')}:</Text>
                        <TextInput
                          style={styles.input}
                          keyboardType="numeric"
                          onChangeText={handleChange('position')}
                          onBlur={handleBlur('position')}
                          value={values.position}
                        />
                        {touched.position && errors.position && (
                          <Text style={styles.errorText}>
                            {errors.position}
                          </Text>
                        )}
                      </View>
                      <View>
                        <Text style={styles.inputLabel}>{t('icon')}:</Text>
                        <View style={styles.multiSelectContainer}>
                          {contactTemplates?.map((item: any) => (
                            <Pressable
                              key={item.id}
                              style={
                                values.logo === item.id
                                  ? styles.multiSelectSelectedOption
                                  : styles.multiSelectOption
                              }
                              onPress={() => {
                                setFieldValue('logo', item.id);
                              }}>
                              <Image
                                source={{uri: item.photo}}
                                style={{
                                  width: 50,
                                  height: 50,
                                }}
                              />
                            </Pressable>
                          ))}
                        </View>
                      </View>

                      {touched.logo && errors.logo && (
                        <Text style={styles.errorText}>{errors.logo}</Text>
                      )}
                    </View>
                  </View>
                  <View
                    style={{display: 'flex', flexDirection: 'row', gap: 10}}>
                    {contact ? (
                      <Pressable
                        style={{
                          ...styles.submitButton,
                          backgroundColor: COLORS.redColor,
                        }}
                        onPress={deleteHandler}>
                        <Text style={styles.title}>{t('delete')}</Text>
                      </Pressable>
                    ) : (
                      ''
                    )}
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
    paddingVertical: 10,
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
    paddingVertical: 10,
    borderRadius: 20,
    borderColor: COLORS.redColor,
    borderWidth: 2,
    backgroundColor: COLORS.mainColor,
  },
  multiSelectOptionText: {
    color: COLORS.redColor,
  },
});

export default ProviderContactModalForm;
