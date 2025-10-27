import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Pressable, Dimensions,
} from 'react-native';
import {Formik, FormikHelpers} from 'formik';
import * as Yup from 'yup';
import {COLORS} from '@/theme/theme.ts';
import ImageCropPicker from 'react-native-image-crop-picker';
import {
  useAddServiceProvidersPhotosMutation,
  useDeleteServiceProvidersPhotosMutation,
  useEditServiceProvidersPhotosMutation,
} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import {photoPermissionIos} from '@/common/helpers/photoPermissionIos.ts';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import {X} from "react-native-feather";
import {t} from 'i18next'

interface FormValues {
  photo: string;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  photoInstance?: any | null;
  providerId: number;
}

const validationSchema = Yup.object().shape({
  photo: Yup.string().required(t('phtRequired')),
});

const {height} = Dimensions.get('window')

const ProviderPhotosModalForm: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  photoInstance,
  providerId,
}) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  useEffect(() => {
    setPhotoUri(photoInstance?.photo);
  }, [photoInstance]);
  const [addServiceProvidersPhotos, {isLoading}] =
    useAddServiceProvidersPhotosMutation();
  const [editServiceProvidersPhotos, {isLoading: editLoading}] =
    useEditServiceProvidersPhotosMutation();
  const [deleteServiceProvidersPhotos, {isLoading: deleteLoading}] =
    useDeleteServiceProvidersPhotosMutation();

  const pickAndCropImage = (
    setFieldValue: (field: string, value: any) => void,
  ) => {
    ImageCropPicker.openPicker({
      cropping: true, // Включаем обрезку
      width: 1600, // Ширина итогового изображения
      height: 900, // Высота итогового изображения
      compressImageQuality: 0.6,
      includeBase64: true, // Включаем Base64
    })
      .then(async image => {
        // Конвертация изображения в Base64
        setFieldValue('photo', `data:${image.mime};base64,${image.data}`);
        setPhotoUri(image.path);
      })
      .catch(error => {
        if (error.toString().includes('library permission')) {
          photoPermissionIos();
        }
      });
  };

  const deleteHandler = () => {
    if (!photoInstance) {
      return;
    }
    deleteServiceProvidersPhotos({
      id: providerId,
      photoId: photoInstance.id,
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
    onClose();
  };

  const handleFormSubmit = (
    values: FormValues,
    {resetForm}: FormikHelpers<FormValues>,
  ) => {
    if (photoInstance) {
      editServiceProvidersPhotos({
        id: providerId,
        photoId: photoInstance.id,
        token: accessToken,
        body: {
          photo: values.photo,
        },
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
    addServiceProvidersPhotos({
      body: {
        photo: values.photo,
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
          <View style={styles.modalHeaderContainer}>
            <X width={32} height={32} color={'#fff'}/>
            <Text style={[styles.title, {color: '#000'}]}>{t('addPhoto')}</Text>
            <Pressable onPress={onClose}>
                <X width={32} height={32}/>
            </Pressable>
          </View>
          <Formik
            initialValues={{photo: ''}}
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
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                  <TouchableOpacity
                    style={styles.photoButton}
                    onPress={() => pickAndCropImage(setFieldValue)}>
                    {photoUri ? (
                      <Image source={{uri: photoUri}} style={styles.photo} />
                    ) : (
                      <Text>{t('selectPhoto')}</Text>
                    )}
                  </TouchableOpacity>
                  {touched.photo && errors.photo && (
                    <Text style={styles.errorText}>{errors.photo}</Text>
                  )}
                </View>
                <View style={{display: 'flex', flexDirection: 'row', gap: 10}}>
                  {photoInstance ? (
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
  photoButton: {
    width: 260,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photo: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.greenColor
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

export default ProviderPhotosModalForm;
