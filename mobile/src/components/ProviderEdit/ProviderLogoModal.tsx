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
import {useEditServiceProvidersMutation} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import {photoPermissionIos} from '@/common/helpers/photoPermissionIos.ts';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import {X} from "react-native-feather";

interface FormValues {
  logo: string;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  logo?: string | null;
  providerId: number;
}

const {height} = Dimensions.get('window')

const ProviderLogoModalForm: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  logo,
  providerId,
}) => {

  const {accessToken} = useAppContext();
  const [photoUri, setPhotoUri] = useState<string | null>(logo);
  const {t} = useTranslation();


  const validationSchema = Yup.object().shape({
    logo: Yup.string().required(t('logoIsRequired')),
  });


  useEffect(() => {
    setPhotoUri(logo);
  }, [logo]);
  const [editServiceProviders, {isLoading}] = useEditServiceProvidersMutation();

  const pickAndCropImage = (
    setFieldValue: (field: string, value: any) => void,
  ) => {
    ImageCropPicker.openPicker({
      cropping: true,
      width: 512,
      height: 512,
      compressImageQuality: 0.8,
      includeBase64: true,
    })
      .then(async image => {
        setFieldValue('logo', `data:${image.mime};base64,${image.data}`);
        setPhotoUri(image.path);
      })
      .catch(error => {
        if (error.toString().includes('library permission')) {
          photoPermissionIos();
        }
      });
  };

  const handleFormSubmit = (
    values: FormValues,
    {resetForm}: FormikHelpers<FormValues>,
  ) => {
    editServiceProviders({
      body: {
        logo: values.logo,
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
      <Modal
          isVisible={visible}
          onBackdropPress={onClose}
          onSwipeComplete={onClose}
          swipeDirection='down'
          style={styles.modal}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeaderContainer}>
            <X width={32} height={32} color={'#fff'}/>
              <Text style={[styles.title, {color: '#000'}]}>{t('editLogo')}</Text>
              <Pressable onPress={onClose}>
                <X width={32} height={32}/>
              </Pressable>
          </View>
          <Formik
            initialValues={{logo: ''}}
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
                      <Image source={{uri: photoUri}} style={styles.logo} />
                    ) : (
                      <Text>{t('selectPhoto')}</Text>
                    )}
                  </TouchableOpacity>
                  {touched.logo && errors.logo && (
                    <Text style={styles.errorText}>{errors.logo}</Text>
                  )}
                </View>
                <Pressable
                  style={styles.submitButton}
                  onPress={handleSubmit as any}>
                  <Text style={styles.title}>{t('saveBtn')}</Text>
                </Pressable>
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
    height: height * 0.5,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20
  },
  modalHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.mainColor,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  photoButton: {
    width: 260,
    height: 260,
  },
  logo: {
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
    backgroundColor: COLORS.redColor,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 16,
  },
});

export default ProviderLogoModalForm;
