import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  ScrollView, Dimensions,
} from 'react-native';
import {Formik, FormikHelpers} from 'formik';
import * as Yup from 'yup';
import {COLORS} from '@/theme/theme.ts';
import Modal from 'react-native-modal'

import {
  useEditServiceProvidersMutation,
  useGetCategoriesQuery,
  useGetCitiesQuery,
  useGetTagsQuery,
} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';
import {X} from "react-native-feather";
import {t} from 'i18next'
import {getLocalized} from '@/locales/getNameByLang.tsx';

interface FormValues {
  mainCity: number;
  cities: any;
  categories: any;
  tags: any;
}

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  serviceProvider: any;
}

const validationSchema = Yup.object().shape({
  mainCity: Yup.number().required(t('cityRequired')),
  cities: Yup.array().optional(),
  categories: Yup.array().optional(),
  tags: Yup.array().optional(),
});

const {height} = Dimensions.get('window')

const ProviderSettings: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  serviceProvider,
}) => {
  const {accessToken} = useAppContext();
  const {t, i18n} = useTranslation()

  const [editServiceProviders, {isLoading}] = useEditServiceProvidersMutation();

  const {data: cities, isLoading: citiesLoading} = useGetCitiesQuery({
    token: accessToken,
  });
  const {data: categories, isLoading: categoriesLoading} =
    useGetCategoriesQuery({token: accessToken});
  const {data: tags, isLoading: tagsLoading} = useGetTagsQuery({
    token: accessToken,
  });

  const handleFormSubmit = (
    values: FormValues,
    {resetForm}: FormikHelpers<FormValues>,
  ) => {
    if (values) {
      editServiceProviders({
        body: {
          main_city: values.mainCity,
          cities: values.cities,
          categories: values.categories,
          tags: values.tags,
        },
        id: serviceProvider.id,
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
        <Modal isVisible={visible} onBackdropPress={onClose} style={styles.modal}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeaderContainer}>
              <X width={32} height={32} color={'#fff'}/>
              <Text style={[styles.title, {color: '#000'}]}>{t('settings')}</Text>
              <Pressable onPress={onClose}>
                <X width={32} height={32}/>
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={{paddingBottom: 24}}>
            <Formik
              initialValues={{
                mainCity: serviceProvider?.main_city?.id,
                cities: serviceProvider?.cities?.flatMap(item => item.id),
                categories: serviceProvider?.categories?.flatMap(
                  item => item.id,
                ),
                tags: serviceProvider?.tags?.flatMap(item => item.id),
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
                      <View style={styles.row}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.label}>{t('mainCity')}</Text>
                          <View style={styles.multiSelectContainer}>
                            {cities?.map((item, index) => (
                              <Pressable
                                key={`main_city_${index}`}
                                style={
                                  values.mainCity === item.id
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => {
                                  setFieldValue('mainCity', item.id);
                                }}>

                                <Text
                                  style={
                                    values.mainCity === item.id
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                 {getLocalized(item, 'name', i18n.language)}
                                </Text>
                              </Pressable>
                            ))}
                          </View>
                          {errors.mainCity && touched.mainCity ? (
                            <Text style={styles.errorText}>
                              {errors.mainCity || errors.mainCity}
                            </Text>
                          ) : (
                            ''
                          )}
                        </View>
                      </View>
                      <View style={styles.row}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.label}>{t('cities')}</Text>
                          <View style={styles.multiSelectContainer}>
                            {cities?.map((item, index) => (
                              <Pressable
                                key={`main_city_${index}`}
                                style={
                                  values.cities.indexOf(item.id) >= 0
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => {
                                  setFieldValue(
                                    'cities',
                                    values.cities.indexOf(item.id) >= 0
                                      ? [
                                          ...values.cities.filter(
                                            i => i !== item.id,
                                          ),
                                        ]
                                      : [...values.cities, item.id],
                                  );
                                }}>
                                <Text
                                  style={
                                    values.cities.indexOf(item.id) >= 0
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                   {getLocalized(item, 'name', i18n.language)}
                                </Text>
                              </Pressable>
                            ))}
                          </View>
                          {errors.cities && touched.cities ? (
                            <Text style={styles.errorText}>
                              {errors.cities || errors.cities}
                            </Text>
                          ) : (
                            ''
                          )}
                        </View>
                      </View>
                      <View style={styles.row}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.label}>{t('categories')}</Text>
                          <View style={styles.multiSelectContainer}>
                            {categories?.map((item, index) => (
                              <Pressable
                                key={`categories_${index}`}
                                style={
                                  values.categories.indexOf(item.id) >= 0
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => {
                                  setFieldValue(
                                    'categories',
                                    values.categories.indexOf(item.id) >= 0
                                      ? [
                                          ...values.categories.filter(
                                            i => i !== item.id,
                                          ),
                                        ]
                                      : [...values.categories, item.id],
                                  );
                                }}>
                                <Text
                                  style={
                                    values.categories.indexOf(item.id) >= 0
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                  {getLocalized(item, 'title', i18n.language)}
                                </Text>
                              </Pressable>
                            ))}
                          </View>
                          {errors.categories && touched.categories ? (
                            <Text style={styles.errorText}>
                              {errors.categories || errors.categories}
                            </Text>
                          ) : (
                            ''
                          )}
                        </View>
                      </View>
                      <View style={styles.row}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.label}>{t('tags')}</Text>
                          <View style={styles.multiSelectContainer}>
                            {tags?.map((item, index) => (
                              <Pressable
                                key={`tags_${index}`}
                                style={
                                  values.tags.indexOf(item.id) >= 0
                                    ? styles.multiSelectSelectedOption
                                    : styles.multiSelectOption
                                }
                                onPress={() => {
                                  setFieldValue(
                                    'tags',
                                    values.tags.indexOf(item.id) >= 0
                                      ? [
                                          ...values.tags.filter(
                                            i => i !== item.id,
                                          ),
                                        ]
                                      : [...values.tags, item.id],
                                  );
                                }}>
                                <Text
                                  style={
                                    values.tags.indexOf(item.id) >= 0
                                      ? styles.multiSelectSelectedOptionText
                                      : styles.multiSelectOptionText
                                  }>
                                  {getLocalized(item, 'name', i18n.language)}
                                </Text>
                              </Pressable>
                            ))}
                          </View>
                          {errors.tags && touched.tags ? (
                            <Text style={styles.errorText}>
                              {errors.tags || errors.tags}
                            </Text>
                          ) : (
                            ''
                          )}
                        </View>
                      </View>
                    </View>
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
    maxHeight: height * 0.8,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20
  },
  modalHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  inputGroup: {
    flex: 1,
    marginRight: 10,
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
  label: {
    fontSize: 14,
    marginBottom: 5,
    color: COLORS.tealColor,
  },
});

export default ProviderSettings;
