import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';
import {Formik, FormikHelpers} from 'formik';
import * as Yup from 'yup';
import {COLORS} from '@/theme/theme.ts';
import {useEditServiceCityPriceMutation} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import Toast from 'react-native-toast-message';
import {useTranslation} from 'react-i18next';
import {t} from 'i18next'
import {getLocalized} from "@/locales/getNameByLang.tsx";

interface FormValues {
  price: number;
  currency: string;
  promotion: string;
}

interface ModalFormProps {
  price?: number;
  currency?: string;
  promotion?: string;
  promotions: [];
  providerId: number | string;
  cityPriceId: number;
  cityName: string;
  onClose?: () => void;
  onPriceChange?: () => void;
}

const validationSchema = Yup.object().shape({
  price: Yup.number().required(t('priceRequired')),
  currency: Yup.string().required(t('currencyRequired')),
  promotion: Yup.number().nullable().optional(),
});

const CityPriceEdit: React.FC<ModalFormProps> = ({
                                                   price,
                                                   currency,
                                                   promotion,
                                                   promotions,
                                                   providerId,
                                                   cityPriceId,
                                                   cityName,
                                                   onClose = () => {},
                                                   onPriceChange = () => {},
                                                 }) => {

  const {accessToken} = useAppContext();
  const {t, i18n} = useTranslation();

  const formatPrice = (value: string) => {
    if (!value) return '';
    const digits = value.replace(/\D/g, '');
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  const [displayPrice, setDisplayPrice] = useState(
    formatPrice(price?.toString() || ''),
  );
  const [editServiceCityPrice] = useEditServiceCityPriceMutation();

  // таймер для debounce
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // флаг, чтобы отличать серверное обновление от пользовательского ввода
  const isServerUpdate = useRef(false);

  const handleFormSubmit = (
    values: FormValues,
    {setValues}: FormikHelpers<FormValues>,
  ) => {
    if (values) {
      console.log({
        price: values.price,
        promotion: values.promotion,
        currency: values.currency,
      })
      editServiceCityPrice({
        body: {
          price: values.price,
          promotion: values.promotion,
          currency: values.currency,
        },
        id: providerId,
        token: accessToken,
        cityPriceId: cityPriceId,
      })
        .unwrap()
        .then((value) => {
          Toast.show({
            type: 'success',
            text1: t('Successfully'),
            text2: t('yourDataChanged'),
          });
          onPriceChange();
          onClose();

          // ⚡️ отмечаем, что данные обновлены с сервера
          isServerUpdate.current = true;
          setValues({
            price: value.price,
            promotion: value.promotion,
            currency: value.currency,
          });
        })
        .catch((error) => {
          console.log(error, 'ERROR');
        });
    }
  };

  return (
    <Formik
      initialValues={{
        price: +price || 0,
        currency: currency || 'UZS',
        promotion: promotion ?? null,
      }}
      validationSchema={validationSchema}
      onSubmit={handleFormSubmit}>
      {({
          handleBlur,
          handleSubmit,
          setFieldValue,
          values,
          errors,
          touched,
        }) => {
        const isFirstRender = useRef(true)
        // автосохранение при изменении значений
        useEffect(() => {
          if (isServerUpdate.current) {
            // сбрасываем флаг и не запускаем автосохранение
            isServerUpdate.current = false;
            return;
          }

          if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
          }

          if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
          }
          debounceTimer.current = setTimeout(() => {
            handleSubmit();
          }, 1000);

          return () => {
            if (debounceTimer.current) clearTimeout(debounceTimer.current);
          };
        }, [values]);

        return (
          <View>
            <View style={styles.modalHeaderContainer}>
              <Text style={styles.title}>{cityName}</Text>
            </View>

            {/* PRICE */}
            <View>
              <Text style={styles.inputLabel}>{t('price')}:</Text>
              <View style={{flexDirection: 'row', gap: 10, marginVertical: 10}}>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={displayPrice}
                  onChangeText={(text) => {
                    const raw = text.replace(/\s/g, '');
                    setFieldValue('price', raw);
                    setDisplayPrice(formatPrice(text));
                  }}
                  onBlur={handleBlur('price')}
                />
                <View style={styles.multiSelectContainerCurrency}>
                  <Pressable
                    style={
                      values.currency === 'USD'
                        ? styles.multiSelectSelectedOptionCurrency
                        : styles.multiSelectOptionCurrency
                    }
                    onPress={() => setFieldValue('currency', 'USD')}>
                    <Text
                      style={
                        values.currency === 'USD'
                          ? styles.multiSelectSelectedOptionTextCurrency
                          : styles.multiSelectOptionTextCurrency
                      }>
                      $
                    </Text>
                  </Pressable>
                  <Pressable
                    style={
                      values.currency === 'UZS'
                        ? styles.multiSelectSelectedOptionCurrency
                        : styles.multiSelectOptionCurrency
                    }
                    onPress={() => setFieldValue('currency', 'UZS')}>
                    <Text
                      style={
                        values.currency === 'UZS'
                          ? styles.multiSelectSelectedOptionTextCurrency
                          : styles.multiSelectOptionTextCurrency
                      }>
                      {t('sum')}
                    </Text>
                  </Pressable>
                </View>
              </View>
              {touched.price && errors.price && (
                <Text style={styles.errorText}>{errors.price}</Text>
              )}
            </View>

            {/* PROMOTION */}
            <View>
              <Text style={styles.inputLabel}>{t('discount')}:</Text>
              <View style={styles.multiSelectContainer}>
                <Pressable
                  style={
                    !values.promotion
                      ? styles.multiSelectSelectedOption
                      : styles.multiSelectOption
                  }
                  onPress={() => setFieldValue('promotion', null)}>
                  <Text
                    style={
                      !values.promotion
                        ? styles.multiSelectSelectedOptionText
                        : styles.multiSelectOptionText
                    }>
                    {t('withoutDiscount')}
                  </Text>
                </Pressable>
                {promotions?.map((item: any) => (
                  <Pressable
                    key={`promo_${item.id}`}
                    style={
                      values.promotion === item.id
                        ? styles.multiSelectSelectedOption
                        : styles.multiSelectOption
                    }
                    onPress={() => setFieldValue('promotion', item.id)}>
                    <Text
                      style={
                        values.promotion === item.id
                          ? styles.multiSelectSelectedOptionText
                          : styles.multiSelectOptionText
                      }>
                      {getLocalized(item, 'name', i18n.language)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        );
      }}
    </Formik>
  );
};

const styles = StyleSheet.create({
  modalHeaderContainer: {},
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.greenColor,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.redColor,
    borderRadius: 5,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  inputLabel: {
    color: COLORS.greenColor,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 10,
  },
  multiSelectContainerCurrency: {
    flexDirection: 'row',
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
    flexDirection: 'row',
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

export default CityPriceEdit;
