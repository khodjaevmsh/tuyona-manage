import React, {FC, memo, useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import Toast from 'react-native-toast-message';
import {useAppContext} from '@/providers/context/context';
import DatePicker from 'react-native-date-picker';
import {COLORS} from '@/theme/theme.ts';
import CustomSelect from '@/components/CustomSelect.tsx';
import ServiceSelectItem from './ServiceSelectItem.tsx';
import {
  useAddEventMutation,
  useEditEventMutation,
  useGetCardsQuery,
  useLazyFindProviderClientQuery,
  useRemoveEventMutation,
} from '@/services/slices/servicePorvider.ts';
import InputMask from '@/components/InputMask/InputMask.tsx';
import {Formik, useFormikContext} from 'formik';
import * as Yup from 'yup';
import {ErrorMessageComponent} from '@/screens/ApplicationsScreen/components/ErrorMessageComponent.tsx';
import { useTranslation } from 'react-i18next';
import {ChevronLeft, ChevronRight, X} from "react-native-feather";

const ProviderCalendarForm = ({
  providerId,
  services,
  initDate,
  eventData,
  clientPhone,
  setClientPhone,
  clientSearchEnd,
  setClientSearchEnd,
  closeModal,
}) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const [selectedService, setSelectedService] = useState<any>();
  const [currentStep, setCurrentStep] = useState<number>(1)

  const [paymentMethodList, setPaymentMethodList] = useState([
    {label: t('toCash'), value: 'CASH'},
    {label: t('toPartner'), value: 'PARTNER'},
  ]);

  const {data: cards, isLoading} = useGetCardsQuery({
    token: accessToken,
    partnerId: providerId,
  });

  useEffect(() => {
    const cardList = [
      {label: t('toCash'), value: 'CASH'},
      {label: t('toPartner'), value: 'PARTNER'},
    ];
    if (cards && cards !== undefined) {
      cards.map((item: any) => {
        cardList.push({
          label: `${t('toCard')} ${item.card_number}`,
          value: item.id,
        });
      });
      setPaymentMethodList(cardList);
    }
  }, [cards]);

  const initialValues = {
    selectedService: eventData?.service || '',
    start: initDate || '',
    start_time: eventData?.start_time || '',
    end_time: eventData?.end_time || '',
    location: eventData?.location || '',
    clientFullname: eventData?.provider_client?.name || '',
    clientPhone:
      eventData?.provider_client?.phone_number.replace('+998', '') || '',
    clientAdditionalPhone:
      eventData?.provider_client?.additional_phone_number?.replace('+998', ''),
    financeCurrency: eventData?.currency || '',
    financeAmount: parseFloat(eventData?.amount),
    financePrepayment: parseFloat(eventData?.prepayment),
    financePrepaymentDeadline: eventData
      ? new Date(eventData?.prepayment_deadline)
      : new Date(),
    financeAmountDeadline: eventData
      ? new Date(eventData?.amount_deadline)
      : new Date(),
    financePaymentMethod:
      eventData?.payment_method === 'CARD'
        ? eventData?.provider_card
        : eventData?.payment_method || '',
    comment: eventData?.comment || '',
  };
  const validationSchema = Yup.object().shape({
    selectedService: Yup.string().required(t('selectService')),
    start: Yup.date().required(t('selectStartDate')),
    start_time: Yup.string().required(t('selectStartTime')),
    end_time: Yup.string().required(t('selectEndTIme')),
    location: Yup.string().optional(),
    clientFullname: Yup.string().required(t('clientFullname')),
    clientPhone: Yup.string()
      .matches(/^\d{9}$/, t('enterCurrectPhoneNumber'))
      .required(t('enterPhoneNumber')),
    financeCurrency: Yup.string().required(t('selectCurrency')),
    financeAmount: Yup.number()
      .typeError(t('amountIsNumber'))
      .required(t('enterAmount')),
    financePrepayment: Yup.number()
      .typeError(t('prepaymentIsNumber'))
      .optional()
      .required(t('enterPrepayment'))
      .max(
        Yup.ref('financeAmount'),
        t('prepaymentLTEAmount'),
      ),
    financePrepaymentDeadline: Yup.date().required(t('enterPrepaymentDeadline')),
    financeAmountDeadline: Yup.date().required(t('enterAmountDeadline')),
    financePaymentMethod: Yup.string().required(t('selectPaymentMethod')),
    comment: Yup.string().optional(),
  });
  const [clientDataFromBase, setClientDataFromBase] = useState<any>({});
  const [clientIsTuyonaUser, setClientIsTuyonaUser] = useState(false);
  const [showAdditionalNumber, setShowAdditionalNumber] = useState(false);

  const [openStartTimePicker, setOpenStartTimePicker] = useState(false);
  const [openEndTimePicker, setOpenEndTimePicker] = useState(false);

  useEffect(() => {
    if (
      eventData?.provider_client?.additional_phone_number &&
      eventData?.provider_client?.additional_phone_number?.length > 0
    ) {
      setShowAdditionalNumber(true);
    }
  }, [eventData]);

  // Финансы
  const [financeCurrency, setFinanceCurrency] = useState('');
  const [financeAmountDeadline, setFinanceAmountDeadline] = useState(
    new Date(),
  );
  const [financePrepaymentDeadline, setFinancePrepaymentDeadline] = useState(
    new Date(),
  );
  const [financePrepaymentDeadlineModal, setFinancePrepaymentDeadlineModal] =
    useState(false);
  const [financeAmountDeadlineModal, setFinanceAmountDeadlineModal] =
    useState(false);

  const [calendarReservationAdd, {}] = useAddEventMutation();
  const [calendarReservationEdit, {}] = useEditEventMutation();
  const [calendarReservationRemove, {}] = useRemoveEventMutation();

  const deleteEvent = () => {
    calendarReservationRemove({
      id: eventData.id,
      token: accessToken,
      partnerId: providerId,
    });
  };

  const [findProviderClientQuery] = useLazyFindProviderClientQuery();
  useEffect(() => {
    if (eventData) {
      setClientSearchEnd(true);
      setClientPhone(eventData?.provider_client?.phone_number);
      setClientDataFromBase({
        phoneNumber: eventData?.provider_client?.phone_number.replace(
          '+998',
          '',
        ),
        name: `${eventData?.provider_client?.name}`,
        additionalPhone: '',
      });
      setFinanceCurrency(eventData?.currency);
    }
  }, [eventData]);

  const searchClient = async clientPhone => {
    if (clientPhone?.length == 9) {
      try {
        const data = await findProviderClientQuery({
          phone: '+998' + clientPhone,
          token: accessToken,
          partnerId: providerId,
        })
          .unwrap()
          .then(({clients, users}) => {
            if (clients.length) {
              const client = clients[0];
              if (client.additional_phone_number.length > 4) {
                setShowAdditionalNumber(true);
              }
              setClientIsTuyonaUser(false);
              return {
                additionalPhone: client.additional_phone_number,
                name: `${client?.name}`,
              };
            } else if (users.length) {
              setClientIsTuyonaUser(true);
              const firstUser = users[0];
              return {
                name: `${firstUser?.first_name} ${firstUser?.last_name}`,
              };
            }
          });
        setClientSearchEnd(true);

        return data;
      } catch (e) {
        console.error('Error catched at find provider client', e);
      }
    }
  };
  const closeModalHandler = () => {
    setClientDataFromBase({});
    closeModal();
  };
  const handleSubmit = async (values: any) => {
    // if (isLoading) {
    //   return;
    // }

    if (!accessToken) {
      Toast.show({
        type: 'info',
        text1: t('logIn'),
        text2: t('youNotAuthorized'),
      });
      return;
    }

    if (!eventData) {
      try {
        await calendarReservationAdd({
          body: {
            service_provider: providerId,
            service: values.selectedService, // selectedService
            start: values.start,
            start_time: values.start_time,
            end_time: values.end_time,
            location: values.location,
            provider_client: {
              name: values.clientFullname,
              phone_number: values.clientPhone,
              additional_phone_number: values.clientAdditionalPhone,
            },
            title: '',
            city: 1,
            currency: values.financeCurrency,
            prepayment: values.financePrepayment,
            prepayment_deadline: values.financePrepaymentDeadline,
            amount_deadline: values.financeAmountDeadline,
            amount: values.financeAmount,
            comment: values.comment,
            payment_method: values.financePaymentMethod,
          },
          token: accessToken,
          partnerId: providerId,
        }).unwrap();

        Toast.show({
          type: 'success',
          text1: t('Successfully'),
          text2: t('reservationSuccessfullyCreated'),
        });

        closeModalHandler();
      } catch (error) {
        console.error(error);
        Toast.show({
          type: 'error',
          text1: t('error'),
          text2: t('failedSendRequest'),
        });
      }
      return;
    } else {

      await calendarReservationEdit({
        body: {
          service_provider: providerId,
          service: values.selectedService, // selectedService
          start: values.start,
          start_time: values.start_time,
          end_time: values.end_time,
          location: values.location,
          provider_client: {
            name: values.clientFullname,
            phone_number: values.clientPhone,
            additional_phone_number: values.clientAdditionalPhone,
          },
          title: eventData.title,
          city: eventData.city,
          currency: values.currency,
          prepayment: values.financePrepayment,
          prepayment_deadline: values.financePrepaymentDeadline.toJSON(),
          amount_deadline: values.financeAmountDeadline.toJSON(),
          amount: values.financeAmount,
          comment: values.comment,
          payment_method: values.financePaymentMethod,
        },
        id: eventData.id,
        token: accessToken,
        partnerId: providerId,
      })
        .unwrap()
        .then(() => {
          Toast.show({
          type: 'success',
          text1: t('Successfully'),
          text2: t('yourDataChanged'),
        });
          closeModalHandler();
        })
        .catch(error => {
          console.log(error);
        });
    }
  };

  if (isLoading) {
    return <ActivityIndicator size={16} color={COLORS.mainColor} />;
  }


  const formatNumber = (value) => {
    return value.toString()?.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  const renderStepItem = (handleChange,handleSubmit,values,errors,touched, setFieldValue) => {
    switch (currentStep) {
      case 1:
        return (
            <View style={styles.serviceContainer}>
              <View style={styles.serviceDetails}>
                <CustomSelect
                  placeholder={t('selectService')}
                  optionsWithCategory={services}
                  labelRenderer={(item: any) => (
                    <ServiceSelectItem service={item} />
                  )}
                  selectedItemId={eventData?.service_obj?.id}
                  onSelect={(value: any) => {
                    setSelectedService(value);
                    setFieldValue('selectedService', value.id);
                    setFieldValue('financeAmount', value.price);
                    setFieldValue('financeCurrency', value.currency);
                    setFinanceCurrency(value.currency)
                  }}
                  disabled={!!eventData}
                />
              </View>
            </View>
        )
      case 2:
        return (
            <View style={styles.serviceContainer}>
              <View style={styles.serviceDetails}>
                <View style={styles.wrapper}>
                  <Text style={styles.label}>{t('phoneNumber')}</Text>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <InputMask
                      inputStyle={{
                        backgroundColor: 'transparent',
                        paddingHorizontal: 0,
                      }}
                      textStyle={styles.input}
                      setPhoneNumber={async value => {
                        setFieldValue('clientPhone', value);
                        // setClientPhone(value);
                        const client = await searchClient(value);
                        if (client?.additionalPhone) {
                          setFieldValue(
                            'clientAdditionalPhone',
                            client?.additionalPhone,
                          );
                        }
                        if (client?.name) {
                          setFieldValue('clientFullname', client.name);
                        }
                      }}
                      defaultValue={clientDataFromBase?.phoneNumber}
                    />

                    <Pressable
                      onPress={() => {
                        setShowAdditionalNumber(prevState => !prevState);
                      }}
                      style={{
                        position: 'absolute',
                        justifyContent: 'center',
                        alignItems: 'center',
                        right: 4,
                        width: 30,
                        height: 32,
                        borderRadius: 9,
                        borderTopStartRadius: 0,
                        borderBottomStartRadius: 0,
                        backgroundColor: COLORS.greenColor,
                      }}>
                      <Text
                        style={{
                          textAlign: 'center',
                          fontSize: 18,
                          color: COLORS.mainColor,
                        }}>
                        {showAdditionalNumber ? '-' : '+'}
                      </Text>
                    </Pressable>
                  </View>
                  {errors.clientPhone && touched.clientPhone ? (
                    <ErrorMessageComponent message={errors.clientPhone} />
                  ) : (
                    ''
                  )}
                </View>
                {clientIsTuyonaUser ? (
                  <Text
                    style={{
                      color: COLORS.greenColor,
                      textAlign: 'center',
                      fontSize: 18,
                      marginBottom: 12,
                    }}>
                    {t('TUYONAUser')}
                  </Text>
                ) : (
                  ''
                )}
                {clientSearchEnd && (
                  <>
                    <View style={styles.wrapper}>
                      <Text style={styles.label}>{t('FIO')}</Text>
                      <TextInput
                        style={[styles.input]}
                        placeholder={t('FIO')}
                        defaultValue={values.clientFullname}
                        onChangeText={handleChange('clientFullname')}
                      />
                      {errors.clientFullname && touched.clientFullname ? (
                        <ErrorMessageComponent
                          message={errors.clientFullname}
                        />
                      ) : (
                        ''
                      )}
                    </View>
                    {showAdditionalNumber ? (
                      <View style={styles.wrapper}>
                        <Text style={styles.label}>{t('addationalPhoneNumber')}</Text>
                        <InputMask
                          inputStyle={{
                            backgroundColor: 'transparent',
                            paddingHorizontal: 0,
                          }}
                          textStyle={styles.input}
                          setPhoneNumber={value => {
                            setFieldValue('clientAdditionalPhone', value);
                          }}
                          defaultValue={values.clientAdditionalPhone}
                        />
                      </View>
                    ) : (
                      ''
                    )}
                  </>
                )}
              </View>
            </View>
        )
      case 3:
        return (
            <>
              <View style={styles.row}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>{t('bookingDate')}</Text>
                  <TextInput
                    style={[
                      styles.input,
                      {backgroundColor: COLORS.lightGray, borderWidth: 0},
                    ]}
                    placeholder="01.01.2025"
                    editable={false}
                    value={initDate}
                  />
                  <Image
                    style={{
                      position: 'absolute',
                      right: 10,
                      bottom: 11,
                      width: 18,
                      height: 18,
                    }}
                    source={require('@/assets/image/calendar-icon.png')}
                  />
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>{t('start')}</Text>
                  <Text
                    style={[
                      styles.input,
                      !!eventData
                        ? {backgroundColor: COLORS.lightGray, borderWidth: 0}
                        : {},
                    ]}
                    onPress={() =>
                      !eventData ? setOpenStartTimePicker(true) : {}
                    }>
                    {values.start_time}
                  </Text>
                  <DatePicker
                    modal
                    open={openStartTimePicker}
                    date={new Date()}
                    onConfirm={date => {
                      setOpenStartTimePicker(false);
                      setFieldValue(
                        'start_time',
                        `${
                          (date.getHours() < 10 ? '0' : '') + date.getHours()
                        }:${
                          (date.getMinutes() < 10 ? '0' : '') +
                          date.getMinutes()
                        }`,
                      );
                    }}
                    onCancel={() => {
                      setOpenStartTimePicker(false);
                    }}
                    mode="time"
                  />
                  <Image
                    style={{
                      position: 'absolute',
                      right: 10,
                      bottom: 11,
                      width: 18,
                      height: 18,
                    }}
                    source={require('@/assets/image/clock-icon.png')}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>{t('end')}</Text>
                  <Text
                    style={[
                      styles.input,
                      !!eventData
                        ? {backgroundColor: COLORS.lightGray, borderWidth: 0}
                        : {},
                    ]}
                    onPress={() =>
                      !eventData ? setOpenEndTimePicker(true) : {}
                    }>
                    {values.end_time}
                  </Text>
                  <DatePicker
                    modal
                    open={openEndTimePicker}
                    date={new Date()}
                    onConfirm={date => {
                      setOpenEndTimePicker(false);
                      setFieldValue(
                        'end_time',
                        `${
                          (date.getHours() < 10 ? '0' : '') + date.getHours()
                        }:${
                          (date.getMinutes() < 10 ? '0' : '') +
                          date.getMinutes()
                        }`,
                      );
                    }}
                    onCancel={() => {
                      setOpenEndTimePicker(false);
                    }}
                    mode="time"
                  />
                  <Image
                    style={{
                      position: 'absolute',
                      right: 10,
                      bottom: 11,
                      width: 18,
                      height: 18,
                    }}
                    source={require('@/assets/image/clock-icon.png')}
                  />
                </View>
              </View>
              <View
                style={{
                  height: 3,
                  borderRadius: 3,
                  width: '100%',
                  backgroundColor: COLORS.tealColor,
                }}
              />
              <View style={styles.commentSection}>
                <Text style={styles.label}>{t('comment')}</Text>
                <TextInput
                  style={[
                    styles.input,
                    styles.textArea,
                    // !!eventData
                    //   ? {
                    //       backgroundColor: COLORS.lightGray,
                    //       borderWidth: 0,
                    //     }
                    //   : {},
                  ]}
                  placeholder={t('comment')}
                  value={values.comment}
                  onChangeText={handleChange('comment')}
                  multiline={true}
                  numberOfLines={4}
                  // editable={!eventData}
                />
              </View>
              <View>
                <Text style={styles.label}>{t('location')}</Text>
                <TextInput
                  style={[
                    styles.input,
                    // !!eventData
                    //   ? {backgroundColor: COLORS.lightGray, borderWidth: 0}
                    //   : {},
                  ]}
                  placeholder={t('location')}
                  value={values.location}
                  // editable={!eventData}
                  onChangeText={handleChange('location')}
                />
              </View>
          </>

        )
      case 4:
        return (
            <View>
              <View style={styles.row}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>{t('currency')}</Text>
                  <View style={styles.multiSelectContainer}>
                    <Pressable
                      style={
                        values.financeCurrency === 'USD'
                          ? styles.multiSelectSelectedOption
                          : styles.multiSelectOption
                      }
                      onPress={() => {
                        setFieldValue('financeCurrency', 'USD');
                        setFinanceCurrency('USD');
                      }}>
                      <Text
                        style={
                          values.financeCurrency === 'USD'
                            ? styles.multiSelectSelectedOptionText
                            : styles.multiSelectOptionText
                        }>
                        {t('dollar')}
                      </Text>
                    </Pressable>
                    <Pressable
                      style={
                        values.financeCurrency === 'UZS'
                          ? styles.multiSelectSelectedOption
                          : styles.multiSelectOption
                      }
                      onPress={() => {
                        setFieldValue('financeCurrency', 'UZS');
                        setFinanceCurrency('UZS');
                      }}>
                      <Text
                        style={
                          values.financeCurrency === 'UZS'
                            ? styles.multiSelectSelectedOptionText
                            : styles.multiSelectOptionText
                        }>
                        {t('sum')}
                      </Text>
                    </Pressable>
                  </View>
                  {errors.financeCurrency && touched.financeCurrency ? (
                    <ErrorMessageComponent message={errors.financeCurrency} />
                  ) : (
                    ''
                  )}
                </View>
              </View>
              {financeCurrency ? (
                <>
                  <View style={styles.row}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>{t('amount')}</Text>
                      <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={formatNumber(values.financeAmount)}
                        onChangeText={value =>
                          setFieldValue(
                            'financeAmount',
                            value.replace(/\s/g, ''),
                          )
                        }
                        editable={true}
                      />
                      <Text
                        style={{
                          position: 'absolute',
                          right: 10,
                          top: 35,
                          height: 18,
                          color: COLORS.tealColor,
                        }}>
                        {financeCurrency === 'USD' ? '$' : t('sum')}
                      </Text>
                      {errors.financeAmount && touched.financeAmount ? (
                        <ErrorMessageComponent message={errors.financeAmount} />
                      ) : (
                        ''
                      )}
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>{t('prepayment')}</Text>
                      <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={formatNumber(values.financePrepayment)}
                        onChangeText={value =>
                          setFieldValue(
                            'financePrepayment',
                            value.replace(/\s/g, ''),
                          )
                        }
                        editable={true}
                      />
                      <Text
                        style={{
                          position: 'absolute',
                          right: 10,
                          top: 35,
                          height: 18,
                          color: COLORS.tealColor,
                        }}>
                        {financeCurrency === 'USD' ? '$' : t('sum')}
                      </Text>
                      {errors.financePrepayment && touched.financePrepayment ? (
                        <ErrorMessageComponent
                          message={errors.financePrepayment}
                        />
                      ) : (
                        ''
                      )}
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>{t('paymentMethod')}</Text>
                      <View style={styles.multiSelectContainer}>
                        {paymentMethodList.map(item => (
                          <Pressable
                            key={`payment_method_${item.value}`}
                            style={
                              values.financePaymentMethod === item.value
                                ? styles.multiSelectSelectedOption
                                : styles.multiSelectOption
                            }
                            onPress={() => {
                              setFieldValue('financePaymentMethod', item.value);
                            }}>
                            <Text
                              style={
                                values.financePaymentMethod === item.value
                                  ? styles.multiSelectSelectedOptionText
                                  : styles.multiSelectOptionText
                              }>
                              {item.label}
                            </Text>
                          </Pressable>
                        ))}
                      </View>
                      {errors.financePaymentMethod &&
                      touched.financePaymentMethod ? (
                        <ErrorMessageComponent
                          message={errors.financePaymentMethod}
                        />
                      ) : (
                        ''
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      height: 3,
                      borderRadius: 3,
                      width: '100%',
                      backgroundColor: COLORS.tealColor,
                    }}
                  />
                  <View style={styles.row}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>{t('prepaymentDeadline')}</Text>
                      <Text
                        style={styles.input}
                        onPress={() => setFinancePrepaymentDeadlineModal(true)}>
                        {financePrepaymentDeadline.toLocaleString()}
                      </Text>
                      <DatePicker
                        modal
                        open={financePrepaymentDeadlineModal}
                        date={financePrepaymentDeadline || new Date()}
                        onConfirm={date => {
                          setFinancePrepaymentDeadlineModal(false);
                          setFinancePrepaymentDeadline(date);
                          setFieldValue('financePrepaymentDeadline', date);
                        }}
                        onCancel={() => {
                          setFinancePrepaymentDeadlineModal(false);
                        }}
                        mode="datetime"
                      />
                      <Image
                        style={{
                          position: 'absolute',
                          right: 10,
                          top: 35,
                          width: 18,
                          height: 18,
                        }}
                        source={require('@/assets/image/clock-icon.png')}
                      />
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>{t('amountDeadline')}</Text>
                      <Text
                        style={styles.input}
                        onPress={() => setFinanceAmountDeadlineModal(true)}>
                        {financeAmountDeadline.toLocaleString()}
                      </Text>
                      <DatePicker
                        modal
                        open={financeAmountDeadlineModal}
                        date={financeAmountDeadline || new Date()}
                        onConfirm={date => {
                          setFinanceAmountDeadlineModal(false);
                          setFinanceAmountDeadline(date);
                          setFieldValue('financeAmountDeadline', date);
                        }}
                        onCancel={() => {
                          setFinancePrepaymentDeadlineModal(false);
                        }}
                        mode="datetime"
                      />
                      <Image
                        style={{
                          position: 'absolute',
                          right: 10,
                          top: 35,
                          width: 18,
                          height: 18,
                        }}
                        source={require('@/assets/image/clock-icon.png')}
                      />
                    </View>
                  </View>
                </>) : ''}
            </View>
        )
    }
  }

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return t('reservationRequest');
      case 2:
        return t('clientInfo');
      case 3:
        return t('bookingDate');
      case 4:
        return t('finance');
      default:
        return '';
    }
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }



  const validateCurrentStep = (values: any, errors: any) => {
    switch (currentStep) {
      case 1:
        return values.selectedService && values.selectedService !== '';
      case 2:
        return values.clientPhone && values.clientFullname;
      case 3:
        return values.start_time && values.end_time;
      default:
        return false;
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}>
      {({
        handleChange,
        handleSubmit,
        values,
        errors,
        touched,
        setFieldValue,
      }) => (
          <>
            <View style={styles.modalHeader}>
              <Text style={styles.headerText}>{getStepTitle()}</Text>
              <TouchableOpacity onPress={closeModal}>
                <X width={24} height={24} color={'#000'} />
              </TouchableOpacity>
            </View>

                <View style={styles.progressContainer}>
                  {[1, 2, 3, 4].map((step) => (
                    <View key={step} style={styles.progressStepContainer}>
                      <View style={[styles.progressDot, currentStep >= step && styles.progressDotActive]} />
                      {step < 4 && (
                        <View style={[styles.progressLine, currentStep > step && styles.progressLineActive]} />
                      )}
                    </View>
                  ))}
                </View>

          {renderStepItem(handleChange,handleSubmit,values,errors,touched, setFieldValue)}

          <View style={styles.navigationContainer}>
                  {currentStep > 1 && (
                    <TouchableOpacity style={styles.navButton} onPress={prevStep}>
                      <ChevronLeft width={18} height={18} color={COLORS.mainColor} />
                      <Text style={styles.navButtonText}>{t('back')}</Text>
                    </TouchableOpacity>
                  )}

                  <View style={styles.navButtonSpacer} />

                  {currentStep < 4 ? (
                       <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      {eventData && (
                          <TouchableOpacity
                              style={[styles.submitButton, {backgroundColor: COLORS.redColor, marginRight: 5}]}
                              onPress={deleteEvent}
                              disabled={isLoading}>
                            <Text style={[styles.submitButtonText]}>{t('delete')}</Text>
                          </TouchableOpacity>
                      )}
                    <TouchableOpacity
                      style={[
                        styles.navButton,
                        styles.nextButton,
                        !validateCurrentStep(values, errors) && styles.navButtonDisabled,
                      ]}
                      onPress={nextStep}
                      disabled={!validateCurrentStep(values, errors)}>
                      <Text style={[styles.navButtonText, styles.nextButtonText]}>{t('next')}</Text>
                      <ChevronRight width={18} height={18} color="#FFF" />
                    </TouchableOpacity>
                       </View>
                  ) : (
                      <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        {eventData && (
                        <TouchableOpacity
                            style={[styles.submitButton, {backgroundColor: COLORS.redColor, marginRight: 5}]}
                            onPress={deleteEvent}
                            disabled={isLoading}>
                            <Text style={styles.submitButtonText}>{t('delete')}</Text>
                        </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={handleSubmit}
                            disabled={isLoading}>
                            <Text style={styles.submitButtonText}>
                              {isLoading ? t('Sending') : eventData ? t('edit') : t('add')}
                            </Text>
                        </TouchableOpacity>
                     </View>
                  )}
                </View>
      </>
      )}
    </Formik>
  );
};

export default memo(ProviderCalendarForm);

const styles = StyleSheet.create({
  modalHeaderContainer: {
    width: '100%',
    minHeight: 150,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerText: {
    fontSize: 18,
    color: '#000',
    fontWeight: '600',
  },
  serviceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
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
    marginBottom: 10,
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


  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    marginBottom: 28,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.greenColor,
    backgroundColor: COLORS.greenColor,
  },
  nextButton: {
    borderColor: COLORS.greenColor,
    backgroundColor: COLORS.greenColor,
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    color: COLORS.mainColor,
    fontSize: 14,
    marginHorizontal: 4,
    fontWeight: '500',
  },
  nextButtonText: {
    color: '#FFF',
  },
  navButtonSpacer: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: COLORS.greenColor,
    paddingVertical: 10,
    paddingHorizontal: 17,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },

  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 14,
  },
  progressStepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
  },
  progressDotActive: {
    backgroundColor: COLORS.greenColor,
  },
  progressLine: {
    width: 30,
    height: 2,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 6,
  },
  progressLineActive: {
    backgroundColor: COLORS.greenColor,
  },
});
