import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Pressable,
  ScrollView,
  Dimensions,
} from 'react-native';
import {Formik, FormikHelpers, FormikErrors} from 'formik';
import * as Yup from 'yup';
import {COLORS} from '@/theme/theme.ts';
import ImageCropPicker from 'react-native-image-crop-picker';
import {
  useAddServicesMutation,
  useDeleteServicesMutation,
  useEditServicesMutation,
} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import {photoPermissionIos} from '@/common/helpers/photoPermissionIos.ts';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import {X} from "react-native-feather";
import ProviderServiceTabs from "../ProviderServiceTabs.tsx";

interface FormValues {
  title_ru: string;
  title_uz: string;
  short_description_ru: string;
  short_description_uz: string;
  currency: string;
  position: number;
  price: string;
  video_link: string | undefined;
  main_photo: string | undefined;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  service?: any | null;
  categoryId: number | undefined;
  providerId: number;
}


const {height} = Dimensions.get('window')

const ProviderServiceModalForm: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  service,
  categoryId,
  providerId,
}) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const [photoUri, setPhotoUri] = useState<string | null>(service?.main_photo || null)
  useEffect(() => {
    setPhotoUri(service?.main_photo);
  }, [service]);
  const [addService, {}] = useAddServicesMutation();
  const [editService, {}] = useEditServicesMutation();
  const [deleteService, {}] = useDeleteServicesMutation();
  const [activeTab, setActiveTab] = useState(0)


  const validationSchema = Yup.object().shape({
    title_ru: Yup.string().required(t('titleRussianRequired')),
    title_uz: Yup.string().required(t('titleUzbekRequired')),
    short_description_ru: Yup.string().required(t('descriptionRussianRequired')),
    short_description_uz: Yup.string().required(t('descriptionUzbekRequired')),
    currency: Yup.string().required(t('currencyRequired')),
    position: Yup.number().required(t('positionRequired')),
    price: Yup.string().required(t('priceRequired')),
    video_link: Yup.string().optional(),
    main_photo: Yup.string().optional(),
  });

  const pickAndCropImage = (
    setFieldValue: (field: string, value: any) => void,
  ) => {
    ImageCropPicker.openPicker({
      cropping: true, // Включаем обрезку
      width: 1600, // Ширина итогового изображения
      height: 900, // Высота итогового изображения
      compressImageQuality: 0.8,
      includeBase64: true, // Включаем Base64
    })
      .then(async image => {
        // Конвертация изображения в Base64
        setFieldValue('main_photo', `data:${image.mime};base64,${image.data}`);
        setPhotoUri(image.path);
      })
      .catch(error => {
        if (error.toString().includes('library permission')) {
          photoPermissionIos();
        }
        console.log('Ошибка выбора изображения:', error);
      });
  };

  const deleteHandler = () => {
    deleteService({
      id: service.id,
      token: accessToken,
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

  const handleSubmitAndFocusTab = (handleSubmit: () => void, errors: FormikErrors<FormValues>) => {
    if (errors.title_ru || errors.title_uz || errors.short_description_ru || errors.short_description_uz) {
      setActiveTab(0);
    } else if (errors.currency || errors.price) {
      setActiveTab(1);
    } else if (errors.position || errors.video_link || errors.main_photo) {
      setActiveTab(2);
    }

    handleSubmit()
  };

  const handleFormSubmit = (values: FormValues, {resetForm, setFieldError}: FormikHelpers<FormValues>,
  ) => {
    if (values.video_link && !values.video_link.startsWith('https://')) {
      setFieldError('video_link', t('videoLinkError'))
      return;
    }
    let image = {};
    if (values.main_photo) {
      image = {main_photo: values.main_photo};
    }
    if (service) {
      editService({
        body: {
          title_ru: values.title_ru,
          title_uz: values.title_uz,
          short_description_ru: values.short_description_ru,
          short_description_uz: values.short_description_uz,
          currency: values.currency,
          position: values.position,
          video_link: values.video_link,
          price: values.price,
          category: categoryId,
          service_provider: providerId,
          ...image,
        },
        token: accessToken,
        id: service.id,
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
          console.log(error, 'ERROR');
        });
      resetForm();
      onClose();
      return;
    }
    if (!image?.main_photo) {
      setFieldError('main_photo', t('photoRequired'));
      return;
    }
    addService({
      body: {
        title_ru: values.title_ru,
        title_uz: values.title_uz,
        short_description_ru: values.short_description_ru,
        short_description_uz: values.short_description_uz,
        currency: values.currency,
        position: values.position,
        price: values.price,
        video_link: values.video_link,
        category: categoryId,
        service_provider: providerId,
        ...image,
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
    setActiveTab(0)
    resetForm();
    onClose();
  };


  return (
    <View>
      <Modal
        isVisible={visible}
        onBackdropPress={onClose}
        onSwipeComplete={onClose}
        swipeDirection="down"
        style={styles.modal}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeaderContainer}>
            <X width={32} height={32} color={'#fff'} />
            <Text style={[styles.title, {color: '#000'}]}>
              {service ? t('editService') : t('addService')}
            </Text>
            <Pressable onPress={() => {
                onClose()
                setActiveTab(0)
              }}>
              <X width={32} height={32} />
            </Pressable>
          </View>

          <ProviderServiceTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          <ScrollView contentContainerStyle={{paddingBottom: 24}}>
            <Formik
              initialValues={{
                title_ru: service?.title_ru || '',
                title_uz: service?.title_uz || '',
                short_description_ru: service?.short_description_ru || '',
                short_description_uz: service?.short_description_uz || '',
                currency: service?.currency || '',
                position: service?.position || 100,
                price: service?.price || '',
                video_link: service?.video_link || '',
                main_photo: undefined,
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
                      {activeTab === 0 ? (
                        <>
                          <View>
                            <Text style={styles.inputLabel}>
                              {t('title')} (RU):
                            </Text>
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
                            <Text style={styles.inputLabel}>
                              {t('title')} (UZ):
                            </Text>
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
                            <Text style={styles.inputLabel}>
                              {t('descriptionProvider')} (RU):
                            </Text>
                            <TextInput
                              style={styles.input}
                              onChangeText={handleChange(
                                'short_description_ru',
                              )}
                              onBlur={handleBlur('short_description_ru')}
                              value={values.short_description_ru}
                            />
                            {touched.short_description_ru &&
                              errors.short_description_ru && (
                                <Text style={styles.errorText}>
                                  {errors.short_description_ru}
                                </Text>
                              )}
                          </View>
                          <View>
                            <Text style={styles.inputLabel}>
                              {t('descriptionProvider')} (UZ):
                            </Text>
                            <TextInput
                              style={styles.input}
                              onChangeText={handleChange(
                                'short_description_uz',
                              )}
                              onBlur={handleBlur('short_description_uz')}
                              value={values.short_description_uz}
                            />
                            {touched.short_description_uz &&
                              errors.short_description_uz && (
                                <Text style={styles.errorText}>
                                  {errors.short_description_uz}
                                </Text>
                              )}
                          </View>
                        </>
                      ) : null}

                      {activeTab === 1 ? (
                        <>
                          <View>
                            <Text style={styles.inputLabel}>
                              {t('currency')}:
                            </Text>
                            <View style={styles.multiSelectContainer}>
                              <Pressable
                                style={
                                  values.currency === 'USD'
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => {
                                  setFieldValue('currency', 'USD');
                                }}>
                                <Text
                                  style={
                                    values.currency === 'USD'
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                  {t('dollar')}
                                </Text>
                              </Pressable>
                              <Pressable
                                style={
                                  values.currency === 'UZS'
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => {
                                  setFieldValue('currency', 'UZS');
                                }}>
                                <Text
                                  style={
                                    values.currency === 'UZS'
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                  {t('sum')}
                                </Text>
                              </Pressable>
                            </View>
                            {touched.currency && errors.currency && (
                              <Text style={styles.errorText}>
                                {errors.currency}
                              </Text>
                            )}
                          </View>
                          <View>
                            <Text style={styles.inputLabel}>{t('price')}:</Text>
                            <TextInput
                              style={styles.input}
                              keyboardType={'numeric'}
                              onChangeText={handleChange('price')}
                              onBlur={handleBlur('price')}
                              value={values.price}
                            />
                            {touched.price && errors.price && (
                              <Text style={styles.errorText}>
                                {errors.price}
                              </Text>
                            )}
                          </View>
                        </>
                      ) : null}
                      {activeTab === 2 ? (
                        <>
                          <View>
                            <Text style={styles.inputLabel}>
                              {t('position')}:
                            </Text>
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
                            <Text style={styles.inputLabel}>
                              {t('videoLink')}:
                            </Text>
                            <TextInput
                              style={styles.input}
                              onChangeText={handleChange('video_link')}
                              onBlur={handleBlur('video_link')}
                              value={values.video_link}
                            />
                            {touched.video_link && errors.video_link && (
                              <Text style={styles.errorText}>
                                {errors.video_link}
                              </Text>
                            )}
                          </View>

                          <TouchableOpacity
                            style={styles.photoButton}
                            onPress={() => pickAndCropImage(setFieldValue)}>
                            {photoUri ? (
                              <Image
                                source={{uri: photoUri}}
                                style={styles.main_photo}
                              />
                            ) : (
                                <View style={styles.emptyPhotoButton}>
                                    <Text>{t('selectPhoto')}</Text>
                                </View>
                            )}
                          </TouchableOpacity>
                          {touched.main_photo && errors.main_photo && (
                            <View
                              style={[
                                styles.photoButton,
                                {
                                  aspectRatio: 'auto',
                                  padding: 5,
                                  paddingTop: 15,
                                },
                              ]}>
                              <Text style={styles.errorText}>
                                {errors.main_photo}
                              </Text>
                            </View>
                          )}
                        </>
                      ) : null}
                    </View>
                  </View>

                  <View
                    style={{display: 'flex', flexDirection: 'row', gap: 10}}>
                    {service ? (
                      <Pressable
                        style={{...styles.submitButton, backgroundColor: COLORS.redColor}}
                        onPress={deleteHandler}>
                        <Text style={styles.title}>{t('delete')}</Text>
                      </Pressable>
                    ) : (
                      ''
                    )}
                    <Pressable
                      style={{...styles.submitButton, backgroundColor: COLORS.greenColor}}
                      onPress={() => handleSubmitAndFocusTab(handleSubmit, errors)}>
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
    height: height * 0.8,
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
    aspectRatio: 1.6,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  emptyPhotoButton: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1.3,
    borderColor: COLORS.greenColor
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  main_photo: {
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

export default ProviderServiceModalForm;
