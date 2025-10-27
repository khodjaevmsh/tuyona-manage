import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  ScrollView,
    Dimensions
} from 'react-native';
import Toast from 'react-native-toast-message';
import {useAppContext} from '@/providers/context/context';
import DatePicker from 'react-native-date-picker';
import {COLORS} from '@/theme/theme.ts';
import CustomSelect from '@/components/CustomSelect.tsx';
import ServiceSelectItem from './ServiceSelectItem.tsx';
import * as Yup from 'yup';
import {
  useAcceptApplicationMutation, useAddPromotionMutation, useEditPromotionMutation,
  useGetCardsQuery, useGetPromotionsQuery,
  useLazyFindProviderClientQuery,
} from '@/services/slices/servicePorvider.ts';
import InputMask from '@/components/InputMask/InputMask.tsx';
import RNPickerSelect from 'react-native-picker-select';
import {Formik} from 'formik';
import {ErrorMessageComponent} from './ErrorMessageComponent.tsx';
import { useTranslation } from 'react-i18next';
import Modal from 'react-native-modal';
import {X} from "react-native-feather";

const {height} = Dimensions.get('window')

const SaleEditModal = (
  {
    providerId,
    sale,
    isModalVisible,
    setModalVisible,
  }
) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();

  const initialValues = {
    name_ru: sale?.name_ru || '',
    name_uz: sale?.name_uz || '',
    discount_type: sale?.discount_type || 'PERCENT',
    discount_amount: sale?.discount_amount || '',
  };

  const validationSchema = Yup.object().shape({
    name_ru: Yup.string().required(t('enterNameRu')),
    name_uz: Yup.string().required(t('enterNameUz')),
    discount_type: Yup.string().required(t('selectTypeDiscount')),
    discount_amount: Yup.string().required('Укажите сумму или процент'),
  });

  // [
  //   {label: 'Процент', value: 'PERCENT'},
  //   {label: 'Фиксированная сумма', value: 'FIXED'},
  // ]

  const [addSale, {}] = useAddPromotionMutation();
  const [editSale, {}] = useEditPromotionMutation();
  const closeModal = () => {
    setModalVisible(false);
  };

  const handleSubmit = async (values: any) => {
    if (sale) {
      try {
        await editSale({
          body: {
            service_provider: providerId,
            name_ru: values.name_ru,
            name_uz: values.name_uz,
            discount_type: values.discount_type,
            discount_amount: values.discount_amount,
          },
          token: accessToken,
          id: sale.id
        }).unwrap();

        Toast.show({
          type: 'success',
          text1: t('Successfully'),
          text2: t('discountSuccessChanged'),
        });

        setModalVisible(false);
      } catch (error) {
        console.log(error);

        Toast.show({
          type: 'error',
          text1: t('error'),
          text2: t('failedSendRequest'),
        });
      }
      return;
    }
    try {
      await addSale({
        body: {
          service_provider: providerId,
          name_ru: values.name_ru,
          name_uz: values.name_uz,
          discount_type: values.discount_type,
          discount_amount: values.discount_amount,
        },
        token: accessToken,
      }).unwrap();

      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('discountSuccessAdded'),
      });

      setModalVisible(false);
    } catch (error) {
      console.log(error);

      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('failedSendRequest'),
      });
    }
  };
  return (
    <Modal isVisible={isModalVisible} onBackdropPress={() => setModalVisible(false)} onSwipeComplete={() => setModalVisible(false)} swipeDirection='down' style={styles.modal}>
      <View style={styles.modalContent}>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}>
          {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
              setFieldValue,
            }) => (
            <ScrollView
              contentContainerStyle={{
                gap: 10,
                justifyContent: 'center',
                alignItems: 'center',
                paddingBottom: 32,
              }}>
              <Pressable
                onPress={event => {
                  event.stopPropagation();
                }}
                style={styles.modalHeaderContainer}>
                <View style={styles.header}>
                    <X width={32} height={32} color={'#fff'}/>
                    <Text style={styles.headerText}>{sale ? t('discountEdit') : t('discountAdd')}</Text>
                     <Pressable onPress={() => setModalVisible(false)}>
                        <X width={32} height={32}/>
                     </Pressable>
                </View>
                <View style={{
                  paddingHorizontal: 10,
                  paddingVertical: 10
                }}>
                  <View>
                    <Text style={styles.inputLabel}>{t('title')} (RU):</Text>
                    <TextInput
                      style={styles.input}
                      onChangeText={handleChange('name_ru')}
                      onBlur={handleBlur('name_ru')}
                      value={values.name_ru}
                    />
                    {touched.name_ru && errors.name_ru && <Text style={styles.errorText}>{errors.name_ru}</Text>}
                  </View>
                  <View>
                    <Text style={styles.inputLabel}>{t('title')} (UZ):</Text>
                    <TextInput
                      style={styles.input}
                      onChangeText={handleChange('name_uz')}
                      onBlur={handleBlur('name_uz')}
                      value={values.name_uz}
                    />
                    {touched.name_uz && errors.name_uz && <Text style={styles.errorText}>{errors.name_uz}</Text>}
                  </View>
                  <View>
                    <Text style={styles.inputLabel}>{t('discountType')}:</Text>
                    <View style={styles.multiSelectContainer}>
                      <Pressable
                        style={values.discount_type === 'PERCENT' ? styles.multiSelectSelectedOption : styles.multiSelectOption}
                        onPress={() => {
                          setFieldValue('discount_type', 'PERCENT');
                        }}>
                        <Text
                          style={
                            values.discount_type === 'PERCENT'
                              ? styles.multiSelectSelectedOptionText
                              : styles.multiSelectOptionText
                          }>
                          {t('percent')}
                        </Text>
                      </Pressable>
                      <Pressable
                        style={values.discount_type === 'FIXED' ? styles.multiSelectSelectedOption : styles.multiSelectOption}
                        onPress={() => {
                          setFieldValue('discount_type', 'FIXED');
                        }}>
                        <Text
                          style={
                            values.discount_type === 'FIXED'
                              ? styles.multiSelectSelectedOptionText
                              : styles.multiSelectOptionText
                          }>
                          {t('fixedAmount')}
                        </Text>
                      </Pressable>
                    </View>
                    {touched.discount_type && errors.discount_type && <Text style={styles.errorText}>{errors.discount_type}</Text>}
                  </View>
                  <View>
                    <Text style={styles.inputLabel}>{t('amountOrPercent')}:</Text>
                    <TextInput
                      style={styles.input}
                      keyboardType={'numeric'}
                      onChangeText={handleChange('discount_amount')}
                      onBlur={handleBlur('discount_amount')}
                      value={values.discount_amount}
                    />
                    {touched.discount_amount && errors.discount_amount && <Text style={styles.errorText}>{errors.discount_amount}</Text>}
                  </View>
                </View>
              </Pressable>
              <Pressable
                style={{flexDirection: 'row', width: '100%', gap: 10}}
                onPress={e => {
                  e.stopPropagation();
                }}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleSubmit}
                  disabled={false}>
                  <Text style={{color: COLORS.mainColor}}>{sale ? t('edit') : t('saveBtn')}</Text>
                </TouchableOpacity>
              </Pressable>
            </ScrollView>
          )}
        </Formik>
      </View>
    </Modal>
  );
};

export default SaleEditModal;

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
    width: '100%',
    minHeight: 150,
    backgroundColor: 'white',
    borderRadius: 16,
  },
  header: {
    height: 64,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#000',
    fontWeight: '700'
  },
  serviceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
  },
  serviceDetails: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  servicePrice: {
    fontSize: 16,
    color: '#FF0000',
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
  label: {
    fontSize: 14,
    marginBottom: 5,
    color: COLORS.tealColor,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.tealColor,
    borderRadius: 12,
    padding: 10,
    fontSize: 14,
    backgroundColor: '#FFF',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  commentSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#00AF9E',
    flex: 1,
    display: 'flex',
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  wrapper: {
    paddingHorizontal: 8,
    marginBottom: 10,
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
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 10,
  },
  inputLabel: {
    color: COLORS.greenColor
  },
});
