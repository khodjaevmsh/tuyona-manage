import React, {memo, useEffect, useState} from 'react';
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
import * as Yup from 'yup';
import Clipboard from '@react-native-clipboard/clipboard';

import Toast from 'react-native-toast-message';
import {Formik} from 'formik';
import {useAppContext} from '@/providers/context/context.tsx';
import {COLORS} from '@/theme/theme.ts';
import {useGetCalendarEventQuery} from '@/providers/redux/slices/calendarEventsSlice.ts';
import {
  useAcceptCalendarEventMutation,
  useActivateCalendarEventMutation,
  useCancelCalendarEventMutation, useCompleteCalendarEventMutation,
} from '@/services/slices/servicePorvider.ts';
import { useTranslation } from 'react-i18next';
import Modal from "react-native-modal";
import {X} from 'react-native-feather'
import {getLocalized} from "@/locales/getNameByLang.tsx";

const {height} = Dimensions.get('window')

const CalendarEventModal = ({
  event,
  isModalVisible,
  setModalVisible,
  setRouteEvent,
}) => {
  const {accessToken, language, providerId} = useAppContext();

  const {data: eventData} = useGetCalendarEventQuery(
    {
      token: accessToken,
      language,
      id: event?.id,
    },
    {
      skip: event === undefined,
    },
  );
  const {t, i18n} = useTranslation();
  const [cardCopyCompleted, setCardCopyCompleted] = useState(false);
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

  const validationSchema = Yup.object().shape({
    financeCurrency: Yup.string().required(t('selectCurrency')),
    financeAmount: Yup.number()
      .typeError(t('amountIsNumber'))
      .required(t('enterAmount')),
    financePrepayment: Yup.number()
      .typeError(t('prepaymentIsNumber'))
      .optional()
      .required(t('enterPrepayment')),
    financePrepaymentDeadline: Yup.date().optional(),
    financeAmountDeadline: Yup.date().optional(),
  });
  const [activateCalendarEvent] = useActivateCalendarEventMutation();
  const [complateCalendarEvent] = useCompleteCalendarEventMutation();
  const [acceptCalendarEvent] = useAcceptCalendarEventMutation();
  const [cancelCalendarEvent] = useCancelCalendarEventMutation();

  const initialValues = {
    financeCurrency: eventData?.currency,
    financeAmount: eventData?.amount,
    financePrepayment: eventData?.prepayment,
    financePrepaymentDeadline: new Date(eventData?.prepayment_deadline),
    financeAmountDeadline: new Date(eventData?.amount_deadline),
  };

  let copyTimeOutInstance = setTimeout(() => {}, 0);

  useEffect(() => {
    if (cardCopyCompleted) {
      clearTimeout(copyTimeOutInstance);
      copyTimeOutInstance = setTimeout(() => {
        setCardCopyCompleted(false);
      }, 2000);
    }
  }, [cardCopyCompleted]);

  const closeModal = () => {
    setModalVisible(false);
    setRouteEvent(null);
  };
  useEffect(() => {
    setFinanceAmountDeadline(
      new Date(eventData?.amount_deadline).toLocaleString('ru'),
    );
    setFinancePrepaymentDeadline(
      new Date(eventData?.prepayment_deadline).toLocaleString('ru'),
    );
  }, [eventData]);

  if (!eventData) {
    return '';
  }
  const acceptCalendarEventHandler = async () => {
    try {
      await acceptCalendarEvent({
        token: accessToken,
        providerId: providerId,
        id: event.id,
      }).unwrap();
      setModalVisible(false);
      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('reservationSuccessfullyActivated'),
      });
    } catch (e) {
      console.log(e, 'ERROR WHY?');

      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('error') + ` ${e}`,
      });
      setModalVisible(false);
    }
  };
  const activateCalendarEventHandler = async () => {
    try {
      await activateCalendarEvent({
        token: accessToken,
        providerId: providerId,
        id: event.id,
      }).unwrap();
      setModalVisible(false);
      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('reservationSuccessfullyActivated'),
      });
    } catch (e) {
      console.log(e);
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('error') + ` ${e}`,
      });
      setModalVisible(false);
    }
  };
  const completeCalendarEventHandler = async () => {
    try {
      await complateCalendarEvent({
        token: accessToken,
        providerId: providerId,
        id: event.id,
      }).unwrap();
      setModalVisible(false);
      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('reservationSuccessfullyCompleted'),
      });
    } catch (e) {
      console.log(e);
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('error') + ` ${e}`,
      });
      setModalVisible(false);
    }
  };
  const cancelCalendarEventHandler = async () => {
    try {
      await cancelCalendarEvent({
        token: accessToken,
        providerId: providerId,
        id: event.id,
      }).unwrap();
      setModalVisible(false);
      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('reservationCanceled'),
      });
    } catch (e) {
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('error')+ ` ${e}`,
      });
      setModalVisible(false);
    }
  };
  const submitHandle = values => {};

  return (
    <View style={{backgroundColor: 'red'}}>
      <Modal isVisible={isModalVisible} onBackdropPress={() => setModalVisible(false)} onSwipeComplete={() => setModalVisible(false)} swipeDirection='down' style={styles.modal}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
              <X width={32} height={32} color='transparent'/>
              <Text style={styles.headerText}>
                {t('reservationRequest')}{' '}
                {new Date(eventData.start)
                  .toLocaleString('ru')
                  .slice(0, 10)}
              </Text>

             <Pressable onPress={() => setModalVisible(false)} >
                <X width={32} height={32}/>
             </Pressable>
          </View>

        <ScrollView
          contentContainerStyle={{
            gap: 10,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={submitHandle}>
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
              setFieldValue,
            }) => (
              <>
                <Pressable
                  onPress={event => {
                    event.stopPropagation();
                  }}
                  style={styles.modalHeaderContainer}>

                  {/* Услуга */}
                  <View style={styles.serviceContainer}>
                    <View style={{display: 'flex', flexDirection: 'row'}}>
                      <Image
                          source={{uri: eventData?.service_obj?.main_photo}}
                          style={{width: '100%', aspectRatio: 1.4}}
                      />
                    </View>
                    <View style={styles.serviceDetails}>
                      <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text style={{fontSize: 18, textAlign: 'center', flex: 1}}>
                          {eventData?.service_provider_obj?.name}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={[styles.serviceContainer]}>
                    <View style={styles.serviceDetails}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{fontSize: 18, textAlign: 'center', flex: 1}}>
                          {t('bookingDetail')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          borderBottomWidth: 1,
                          borderStyle: 'dashed',
                          borderColor: COLORS.greenColor,
                        }}>
                        <Text>{t('service')}:</Text>
                        <Text>{eventData?.service_obj?.title}</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          borderBottomWidth: 1,
                          borderStyle: 'dashed',
                          borderColor: COLORS.greenColor,
                        }}>
                        <Text>{t('start')}:</Text>
                        <Text>{eventData?.start_time}</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          borderBottomWidth: 1,
                          borderStyle: 'dashed',
                          borderColor: COLORS.greenColor,
                        }}>
                        <Text>{t('end')}:</Text>
                        <Text>{eventData?.end_time}</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          borderBottomWidth: 1,
                          borderStyle: 'dashed',
                          borderColor: COLORS.greenColor,
                        }}>
                        <Text>{t('location')}:</Text>
                        <Text>{eventData?.location}</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          borderBottomWidth: 1,
                          borderStyle: 'dashed',
                          borderColor: COLORS.greenColor,
                        }}>
                        <Text>{t('comment')}:</Text>
                        <Text>{eventData?.description || '-'}</Text>
                      </View>
                      {eventData?.city_obj ? (
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            borderBottomWidth: 1,
                            borderStyle: 'dashed',
                            borderColor: COLORS.greenColor,
                          }}>
                          <Text>{t('city')}:</Text>
                          <Text>{getLocalized(eventData?.city_obj, 'name', i18n.language)}</Text>
                        </View>
                      ) : ''}
                    </View>
                    <View style={styles.serviceDetails}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{fontSize: 18, textAlign: 'center', flex: 1}}>
                          {t('finance')}
                        </Text>
                      </View>

                      <>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            borderBottomWidth: 1,
                            borderStyle: 'dashed',
                            borderColor: COLORS.greenColor,
                          }}>
                          <Text>{t('prepayment')}:</Text>
                          <Text>
                            {(+eventData?.prepayment)?.toLocaleString('ru')}{' '}
                            {eventData?.currency === 'USD' ? '$' : t('sum')}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            borderBottomWidth: 1,
                            borderStyle: 'dashed',
                            borderColor: COLORS.greenColor,
                          }}>
                          <Text style={{maxWidth: 150}}>
                            {t('prepaymentDeadline')}:
                          </Text>
                          <View>
                            <Text>
                              {
                                new Date(eventData?.prepayment_deadline)
                                  .toLocaleString('ru')
                                  .split(', ')[0]
                              }
                            </Text>
                            <Text style={{textAlign: 'right'}}>
                              {
                                new Date(eventData?.prepayment_deadline)
                                  .toLocaleString('ru')
                                  .split(', ')[1]
                              }
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            borderBottomWidth: 1,
                            borderStyle: 'dashed',
                            borderColor: COLORS.greenColor,
                          }}>
                          <Text>{t('amount')}:</Text>
                          <Text>
                            {(+eventData?.amount).toLocaleString('ru')}{' '}
                            {eventData?.currency === 'USD' ? '$' : t('sum')}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            borderBottomWidth: 1,
                            borderStyle: 'dashed',
                            borderColor: COLORS.greenColor,
                          }}>
                          <Text style={{maxWidth: 150}}>
                            {t('amountDeadline')}:
                          </Text>
                          <View>
                            <Text>
                              {
                                new Date(eventData?.amount_deadline)
                                  .toLocaleString('ru')
                                  .split(', ')[0]
                              }
                            </Text>
                            <Text style={{textAlign: 'right'}}>
                              {
                                new Date(eventData?.amount_deadline)
                                  .toLocaleString('ru')
                                  .split(', ')[1]
                              }
                            </Text>
                          </View>
                        </View>
                      </>

                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          borderBottomWidth: 1,
                          borderStyle: 'dashed',
                          borderColor: COLORS.greenColor,
                        }}>
                        <Text>{t('paymentMethod')}:</Text>
                        <Text>
                          {eventData?.payment_method === 'CARD'
                            ? t('toCard')
                            : eventData?.payment_method === 'CASH'
                            ? t('toCash')
                            : t('toPartner')}
                        </Text>
                      </View>
                      {eventData?.payment_method === 'CARD' ? (
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            borderBottomWidth: 1,
                            borderStyle: 'dashed',
                            borderColor: COLORS.greenColor,
                          }}>
                          <Text>{t('toCard')}:</Text>
                          <Pressable
                            onPress={() => {
                              Clipboard.setString(
                                eventData?.provider_card_number,
                              );
                              setCardCopyCompleted(true);
                            }}>
                            <Text
                              style={{
                                color: COLORS.greenColor,
                              }}>
                              {cardCopyCompleted
                                ? t('cardCopy')
                                : eventData?.provider_card_number
                                    ?.match(/.{1,4}/g)
                                    .join(' ')}
                            </Text>
                          </Pressable>
                        </View>
                      ) : (
                        ''
                      )}
                    </View>
                  </View>
                </Pressable>
                {eventData.status === 'CLIENT_CHANGE' && (
                  <View style={{flexDirection: 'row', width: '100%', gap: 10}}>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        {backgroundColor: COLORS.redColor},
                      ]}
                      onPress={cancelCalendarEventHandler}>
                      <Text style={{color: COLORS.mainColor}}>{t('refuse')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.button}
                      onPress={acceptCalendarEventHandler}>
                      <Text style={{color: COLORS.mainColor}}>{t('accepted')}</Text>
                    </TouchableOpacity>
                  </View>
                )}
                {eventData.status == 'WAITING_FOR_PAYMENT' && (
                  <View style={{flexDirection: 'row', width: '100%', gap: 10}}>
                    <TouchableOpacity
                      style={[styles.button, {flex: 0, width: '36%', backgroundColor: COLORS.redColor}]}
                      onPress={() => {
                        setModalVisible(false);
                      }}>
                      <Text style={{color: COLORS.mainColor}}>{t('close')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={activateCalendarEventHandler}>
                      <Text style={{color: COLORS.mainColor}}>
                        {t('prepaymentIncome')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
                {eventData.status == 'ACTIVE' && (
                  <View style={{flexDirection: 'row', width: '100%', gap: 10}}>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        {backgroundColor: COLORS.redColor},
                      ]}
                      onPress={() => {
                        setModalVisible(false);
                      }}>
                      <Text style={{color: COLORS.mainColor}}>{t('close')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.button}
                      onPress={activateCalendarEventHandler}>
                      <Text style={{color: COLORS.mainColor}}>
                        {t('complete')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </>
            )}
          </Formik>
        </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default memo(CalendarEventModal);

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end',
    marginTop: 50,
  },
  modalContent: {
    minHeight: height * 0.4,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  modalHeaderContainer: {
    width: '100%',
    minHeight: 150,
    backgroundColor: 'white',
    borderRadius: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  headerText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#000',
    fontWeight: '500'
  },
  serviceContainer: {
    flexDirection: 'column',
    marginBottom: 20,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
  },
  serviceDetails: {
    flex: 1,
    paddingBottom: 10,
    paddingHorizontal: 20,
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
    color: COLORS.greenColor,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.greenColor,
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
    paddingHorizontal: 4,
  },
  wrapper: {
    paddingHorizontal: 8,
    marginBottom: 10,
  },
});
