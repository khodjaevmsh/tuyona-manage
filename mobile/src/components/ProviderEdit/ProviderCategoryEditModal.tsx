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
import {COLORS} from '@/theme/theme.ts';
import {
  useAddServiceCategoryMutation,
  useDeleteServiceCategoryMutation,
  useEditServiceCategoryMutation,
  useGetColorsQuery,
} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import {X} from "react-native-feather";
import {t} from 'i18next'


interface FormValues {
  title_ru: string;
  title_uz: string;
  color_palette: number;
  position: number;
  is_active: boolean;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  category?: any | null;
  providerId?: string | null;
}

const validationSchema = Yup.object().shape({
  title_ru: Yup.string().required(t('titleRussianRequired')),
  title_uz: Yup.string().required(t('titleUzbekRequired')),
  color_palette: Yup.string().required(t('colorRequired')),
  position: Yup.string().required(t('positionRequired')),
  is_active: Yup.boolean().required(t('pasteStatus')),
});

const {height} = Dimensions.get('window')

const ProviderCategoryEditModal: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  category,
  providerId,
}) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const [addServiceCategory, {}] = useAddServiceCategoryMutation();
  const [editServiceCategory, {}] = useEditServiceCategoryMutation();
  const [deleteServiceCategory, {}] = useDeleteServiceCategoryMutation();
  const {data: colors, isLoading: loading} = useGetColorsQuery({
    token: accessToken,
  });

  const deleteHandler = () => {
    deleteServiceCategory({
      token: accessToken,
      id: category.id,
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
    console.log(values)
    if (category) {
      editServiceCategory({
        body: {
          title_ru: values.title_ru,
          title_uz: values.title_uz,
          color_palette: values.color_palette,
          position: values.position,
          service_provider: providerId,
          is_active: values.is_active,
        },
        id: category.id,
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
      return;
    }
    addServiceCategory({
      body: {
        title_ru: values.title_ru,
        title_uz: values.title_uz,
        color_palette: values.color_palette,
        position: values.position,
        service_provider: providerId,
        is_active: values.is_active,
      },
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
              <Text style={[styles.title, {color: '#000'}]}>{category ? t('changeCategory') : t('createCategory')}</Text>
              <Pressable onPress={onClose}>
                <X width={32} height={32}/>
              </Pressable>
            </View>
            <Formik
              initialValues={{
                title_ru: category?.title_ru || '',
                title_uz: category?.title_uz || '',
                color_palette: category?.color_palette,
                position: category?.position,
                is_active: category?.is_active,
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
                        <Text style={styles.inputLabel}>{t('title')} (RU):</Text>
                        <TextInput
                          style={styles.input}
                          onChangeText={handleChange('title_ru')}
                          onBlur={handleBlur('title_ru')}
                          value={values.title_ru}
                        />
                        {touched.title_ru && errors.title_ru && (
                          <Text style={styles.errorText}>
                            {errors.title_ru}
                          </Text>
                        )}
                      </View>
                      <View>
                        <Text style={styles.inputLabel}>{t('title')} (UZ):</Text>
                        <TextInput
                          style={styles.input}
                          onChangeText={handleChange('title_uz')}
                          onBlur={handleBlur('title_uz')}
                          value={values.title_uz}
                        />
                        {touched.title_uz && errors.title_uz && (
                          <Text style={styles.errorText}>
                            {errors.title_uz}
                          </Text>
                        )}
                      </View>
                      <View>
                        <Text style={styles.inputLabel}>{t('categoryColor')}:</Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            gap: 2,
                            paddingVertical: 10,
                          }}>
                          {colors?.map((item: any) => (
                            <Pressable
                              key={`payment_method_${item.id}`}
                              style={[
                                styles.colorInput,
                                values.color_palette === item.id
                                  ? {
                                      borderWidth: 2,
                                    }
                                  : {
                                      borderWidth: 0,
                                    },
                                {
                                  backgroundColor: item.color,
                                },
                              ]}
                              onPress={() => {
                                setFieldValue('color_palette', item.id);
                              }}></Pressable>
                          ))}
                        </View>
                        {touched.color_palette && errors.color_palette && (
                          <Text style={styles.errorText}>
                            {errors.color_palette}
                          </Text>
                        )}
                      </View>
                      <View>
                        <Text style={styles.inputLabel}>{t('position')} (UZ):</Text>
                        <TextInput
                          style={styles.input}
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
                        <Text style={styles.inputLabel}>{t('state')}:</Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            gap: 2,
                            paddingVertical: 10,
                          }}>
                          <Pressable
                            key={`is_active_true`}
                            style={
                              values.is_active
                                ? styles.multiSelectSelectedOption
                                : styles.multiSelectOption
                            }
                            onPress={() => {
                              setFieldValue('is_active', true);
                            }}>
                            <Text
                              style={
                                values.is_active
                                  ? styles.multiSelectSelectedOptionText
                                  : styles.multiSelectOptionText
                              }>
                              {t('active')}
                            </Text>
                          </Pressable>
                          <Pressable
                            key={`is_active_false`}
                            style={
                              !values.is_active
                                ? styles.multiSelectSelectedOption
                                : styles.multiSelectOption
                            }
                            onPress={() => {
                              setFieldValue('is_active', false);
                            }}>
                            <Text
                              style={
                                !values.is_active
                                  ? styles.multiSelectSelectedOptionText
                                  : styles.multiSelectOptionText
                              }>
                              {t('inactive')}
                            </Text>
                          </Pressable>
                        </View>
                        {touched.is_active && errors.is_active && (
                          <Text style={styles.errorText}>
                            {errors.is_active}
                          </Text>
                        )}
                      </View>

                    </View>
                  </View>
                  <View
                    style={{display: 'flex', flexDirection: 'row', gap: 10}}>
                    {category ? (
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
                      onPress={() => {
                        handleSubmit();
                      }}>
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
  )
};

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end'
  },
  modalContent: {
    minHeight: height * 0.5,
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
  colorInput: {
    width: 20,
    height: 20,
    borderRadius: 20,
    borderColor: COLORS.blackColor,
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


  multiSelectContainerCurrency: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 0,
    position: 'absolute',
    top: 23,
    right: 5,
    overflow: 'hidden',
    borderRadius: 8,
    borderColor: COLORS.redColor,
    borderWidth: 2,
  },
  multiSelectSelectedOptionCurrency: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: COLORS.redColor,
  },
  multiSelectSelectedOptionTextCurrency: {
    color: COLORS.mainColor,
  },
  multiSelectOptionCurrency: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: COLORS.mainColor,
  },
  multiSelectOptionTextCurrency: {
    color: COLORS.redColor,
  },
  multiSelectContainer: {
    paddingVertical: 5,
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
});

export default ProviderCategoryEditModal;
