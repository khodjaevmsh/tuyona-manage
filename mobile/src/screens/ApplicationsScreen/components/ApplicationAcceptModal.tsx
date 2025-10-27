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
  useAcceptApplicationMutation,
  useGetCardsQuery,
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

const ApplicationAcceptModal = ({
  providerId,
  services,
  application,
  isModalVisible,
  setModalVisible,
}) => {
  const initialValues = {
    service: application?.service || '',
    start: application?.date || '',
    start_time: application?.start_time || '',
    end_time: application?.end_time || '',
    location: application?.location || '',
    clientFullname:
      `${application?.client?.first_name} ${application?.client?.last_name}` ||
      '',
    clientPhone: application?.client?.phone_number.replace('+998', '') || '',
    clientAdditionalPhone: '',
    financeCurrency: application?.currency || '',
    financeAmount: parseInt(application?.amount).toString() || '',
    financePrepayment: '',
    financePrepaymentDeadline: new Date(),
    financeAmountDeadline: new Date(),
    financePaymentMethod: application?.method || '',
    description: application?.comment || '',
    client_can_change: false,
  };
  const {t} = useTranslation();

  const validationSchema = Yup.object().shape({
    service: Yup.string().required(t('selectService')),
    start: Yup.date().required(t('selectStartDate')),
    start_time: Yup.string().required(t('selectStartTime')),
    end_time: Yup.string().required(t('selectEndTime')),
    location: Yup.string().optional(),
    clientFullname: Yup.string().required(t('clientFullname')),
    clientPhone: Yup.string()
      .matches(/^\d{9}$/, t('enterCorrectPhone'))
      .required(t('enterPhoneNumber')),
    financeCurrency: Yup.string().required(t('selectCurrency')),
    financeAmount: Yup.number()
      .typeError(t('amountIsNumber'))
      .required(t('enterAmount')),
    financePrepayment: Yup.number()
      .typeError(t('prepaymentIsNumber'))
      .required(t('enterPrepayment'))
      .max(
        Yup.ref('financeAmount'),
        t('prepaymentLTEAmount')
      ),
    financePrepaymentDeadline: Yup.date().optional(),
    financeAmountDeadline: Yup.date().optional(),
    financePaymentMethod: Yup.string().required(t('selectPaymentMethod')),
    description: Yup.string().optional(),
    client_can_change: Yup.boolean().optional(),
  });

  const [isContentVisible, setIsContentVisible] = useState(false);
  const {accessToken} = useAppContext();
  const [startDate, setStartDate] = useState(new Date());
  const [clientPhone, setClientPhone] = useState('');
  const [clientDataFromBase, setClientDataFromBase] = useState({});
  const [clientSearchEnd, setClientSearchEnd] = useState(false);
  const [clientIsTuyonaUser, setClientIsTuyonaUser] = useState(false);
  const [showAdditionalNumber, setShowAdditionalNumber] = useState(false);

  // Финансы
  const [financeCurrency, setFinanceCurrency] = useState(null);
  const [paymentMethodList, setPaymentMethodList] = useState([
    {label: t('toCash'), value: 'cash'},
    {label: t('toPartner'), value: 'partner'},
  ]);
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
  const {data: cards, isLoading} = useGetCardsQuery({
    token: accessToken,
    partnerId: providerId,
  });

  const [acceptApplication, {error: acceptApplicationError}] =
    useAcceptApplicationMutation();

  const [findProviderClientQuery, {data, error}] =
    useLazyFindProviderClientQuery();
  useEffect(() => {
    setClientSearchEnd(true);
    setClientPhone(application?.client?.phone_number);
    setClientDataFromBase({
      phoneNumber: application?.client?.phone_number.replace('+998', ''),
      name: `${application?.client?.first_name} ${application?.client?.last_name}`,
      additionalPhone: '',
    });
    setFinanceCurrency(application?.currency);
    const cardList = [
      {label: t('toCash'), value: 'CASH'},
      {label: t('toPartner'), value: 'PARTNER'},
    ];
    if (cards && cards !== undefined) {
      cards.map(item => {
        cardList.push({
          label: `${t('toCard')} ${item.card_number}`,
          value: item.id,
        });
      });
      setPaymentMethodList(cardList);
    }
  }, [application, cards]);

  const closeModal = () => {
    setClientSearchEnd(false);
    setClientPhone('');
    setModalVisible(false);
  };
  useEffect(() => {
    if (clientPhone?.length == 9) {
      (async () => {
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
                setClientDataFromBase(prevState => {
                  return {
                    ...prevState,
                    additionalPhone: client.additional_phone_number,
                  };
                });
                if (client.additional_phone_number.length > 4) {
                  setShowAdditionalNumber(true);
                }
              } else if (users.length) {
                setClientIsTuyonaUser(true);
                const user = users[0];
              }
            });
        } catch (e) {
          console.error('Error catched at find provider client');
        }
        setClientSearchEnd(true);
      })();
    }
  }, [clientPhone]);
  useEffect(() => {
    if (isModalVisible) {
      if (initialValues.clientPhone?.length == 9) setClientSearchEnd(true);
      setTimeout(() => setIsContentVisible(true), 200); // Время должно соответствовать анимации
    } else {
      setIsContentVisible(false);
    }
  }, [isModalVisible]);
  const handleSubmit = async values => {
    try {
      await acceptApplication({
        body: {
          service_provider: providerId,
          service: values.service,
          start: values.start,
          city: application?.city,
          start_time: values.start_time,
          end_time: values.end_time,
          location: values.location,
          provider_client: {
            name: values.clientFullname,
            phone_number: '+998' + values.clientPhone,
            additional_phone_number:
              values.clientAdditionalPhone.length > 0 && showAdditionalNumber
                ? '+998' + values.clientAdditionalPhone
                : '',
          },
          title: '',
          currency: values.financeCurrency,
          prepayment: values.financePrepayment,
          prepayment_deadline: values.financePrepaymentDeadline,
          payment_method: values.financePaymentMethod,
          amount_deadline: values.financeAmountDeadline,
          amount: values.financeAmount,
          description: values.description,
          client_can_change: values.client_can_change,
        },
        token: accessToken,
        partnerId: providerId,
        id: application?.id,
      }).unwrap();

      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('requestSuccessfullySubmitted'),
      });

      setModalVisible(false);
    } catch (error) {
      setModalVisible(false);
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('failedSendRequest'),
      });
    }
  };

  const formatNumber = value => {
    return value?.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  return (
   <Modal isVisible={isModalVisible} onBackdropPress={() => setModalVisible(false)} onSwipeComplete={() => setModalVisible(false)} swipeDirection='down' style={styles.modal}>
      <View style={styles.modalContent}>
           <Pressable onPress={() => setModalVisible(false)} style={{alignSelf: 'flex-end'}}>
              <X width={32} height={32} color='#000'/>
           </Pressable>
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
                paddingVertical: 20,
              }}>
              <Pressable
                onPress={event => {
                  event.stopPropagation();
                }}
                style={styles.modalHeaderContainer}>
                <View style={styles.header}>
                  <Text style={styles.headerText}>{t('reservationRequest')}</Text>
                </View>

                {/* Услуга */}
                <View style={styles.serviceContainer}>
                  <View style={styles.serviceDetails}>
                    <CustomSelect
                      placeholder={t('selectService')}
                      optionsWithCategory={services}
                      labelRenderer={item => (
                        <ServiceSelectItem service={item} />
                      )}
                      selectedItemId={application?.service?.id}
                      onSelect={value => setFieldValue('service', value.id)}
                      disabled={true}
                    />
                  </View>
                </View>
              </Pressable>
              <Pressable
                onPress={event => {
                  event.stopPropagation();
                }}
                style={styles.modalHeaderContainer}>
                <View style={styles.header}>
                  <Text style={styles.headerText}>{t('clientInfo')}</Text>
                </View>

                {/* Услуга */}
                <View style={styles.serviceContainer}>
                  <View style={styles.serviceDetails}>
                    <View style={styles.wrapper}>
                      <Text style={styles.label}>{t('phoneNumber')}</Text>
                      <InputMask
                        inputStyle={{
                          backgroundColor: 'transparent',
                          paddingHorizontal: 0,
                        }}
                        textStyle={[
                          styles.input,
                          {backgroundColor: COLORS.lightGray, borderWidth: 0},
                        ]}
                        editable={false}
                        setPhoneNumber={value => {
                          setFieldValue('clientPhone', value);
                          setClientPhone(value);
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
                          right: 12,
                          top: 28,
                          width: 30,
                          height: 30,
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
                            value={values.clientFullname}
                            onChangeText={handleChange('clientFullname')}
                          />
                        </View>
                        {showAdditionalNumber ? (
                          <View style={styles.wrapper}>
                            <Text style={styles.label}>
                              {t('addationalPhoneNumber')}
                            </Text>
                            <InputMask
                              inputStyle={{
                                backgroundColor: 'transparent',
                                paddingHorizontal: 0,
                              }}
                              textStyle={[styles.input]}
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
              </Pressable>
              <Pressable
                onPress={event => {
                  event.stopPropagation();
                }}
                style={styles.modalContainer}>
                {/* Дата и время */}

                {isContentVisible ? (
                  <>
                    <View style={styles.row}>
                      <View style={styles.inputGroup}>
                        <Text style={styles.label}>{t('bookingDate')}:</Text>
                        <TextInput
                          style={[
                            styles.input,
                            !!application
                              ? {
                                  backgroundColor: COLORS.lightGray,
                                  borderWidth: 0,
                                }
                              : {},
                          ]}
                          placeholder="01.01.2025"
                          editable={false}
                          value={application?.date
                            .split('-')
                            .reverse()
                            .join('.')}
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
                            !!application
                              ? {
                                  backgroundColor: COLORS.lightGray,
                                  borderWidth: 0,
                                }
                              : {},
                          ]}>
                          {values.start_time}
                        </Text>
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
                            !!application
                              ? {
                                  backgroundColor: COLORS.lightGray,
                                  borderWidth: 0,
                                }
                              : {},
                          ]}>
                          {values.end_time}
                        </Text>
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
                          !!application
                            ? {
                                backgroundColor: COLORS.lightGray,
                                borderWidth: 0,
                              }
                            : {},
                        ]}
                        placeholder={t('comment')}
                        value={values.description}
                        onChangeText={handleChange('description')}
                        multiline={true}
                        numberOfLines={4}
                        editable={false}
                      />
                    </View>
                    <View>
                      <Text style={styles.label}>{t('location')}</Text>
                      <TextInput
                        style={[
                          styles.input,
                          !!application
                            ? {
                                backgroundColor: COLORS.lightGray,
                                borderWidth: 0,
                              }
                            : {},
                        ]}
                        placeholder={t('location')}
                        value={values.location}
                        editable={false}
                        onChangeText={handleChange('location')}
                      />
                    </View>
                    {application?.city_obj ? (
                      <Text>{t('city')}: {application?.city_obj?.name_ru}</Text>
                    ) : (
                      ''
                    )}
                  </>
                ) : (
                  ''
                )}

                {/* Кнопка отправки */}
              </Pressable>
              <Pressable
                onPress={event => {
                  event.stopPropagation();
                }}
                style={styles.modalHeaderContainer}>
                {/* Дата и время */}
                <View style={styles.header}>
                  <Text style={styles.headerText}>{t('finance')}</Text>
                </View>
                <View style={{padding: 20}}>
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
                        <ErrorMessageComponent
                          message={errors.financeCurrency}
                        />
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
                            <ErrorMessageComponent
                              message={errors.financeAmount}
                            />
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
                          {errors.financePrepayment &&
                          touched.financePrepayment ? (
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
                                  setFieldValue(
                                    'financePaymentMethod',
                                    item.value,
                                  );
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
                            onPress={() =>
                              setFinancePrepaymentDeadlineModal(true)
                            }>
                            {financePrepaymentDeadline.toLocaleString()}
                          </Text>
                          <DatePicker
                            modal
                            open={financePrepaymentDeadlineModal}
                            date={startDate}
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
                              bottom: 11,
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
                            date={startDate}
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
                              bottom: 11,
                              width: 18,
                              height: 18,
                            }}
                            source={require('@/assets/image/clock-icon.png')}
                          />
                        </View>
                      </View>
                    </>
                  ) : (
                    ''
                  )}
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
                  <Text style={{color: COLORS.mainColor}}>{t('accepted')}</Text>
                </TouchableOpacity>
              </Pressable>
            </ScrollView>
          )}
        </Formik>
      </View>
    </Modal>
  );
};

export default ApplicationAcceptModal;

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end'
  },
  modalContent: {
    height: height * 0.9,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20
  },
  modalContainer: {
    width: '100%',
    minHeight: 330,
    backgroundColor: 'white',
    borderRadius: 16,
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00AF9E',
    borderTopEndRadius: 16,
    borderTopStartRadius: 16,
  },
  headerText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#fff',
  },
  serviceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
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
