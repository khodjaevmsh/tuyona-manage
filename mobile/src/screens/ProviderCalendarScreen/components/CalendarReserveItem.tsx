import React, {KeyboardAvoidingView, StyleSheet, Text, View} from 'react-native';
import {COLORS, width} from '@/theme/theme';
import {FlatList, Pressable} from 'react-native-gesture-handler';
import {memo, useEffect, useState} from 'react';
import CalendarEventModal from '@/components/Modals/CalendarEventModal';
import LinearGradient from 'react-native-linear-gradient';
import {useTranslation} from 'react-i18next';
import {useNotifications} from "@/providers/context/useNotifications.tsx";
import {useAppSelector} from "@/providers/redux/type.ts";
import {useGetNotificationsQuery} from "@/services/slices/notificationSlice.ts";

const CalendarReserveItem = ({
                               item,
                               status,
                               index,
                               routeEvent,
                               setRouteEvent,
                             }) => {
  const {t} = useTranslation();
  const [selectedEvent, setSelectedEvent] = useState();
  const [eventModal, setEventModal] = useState(false);

  const {eventMarkAsRead} = useNotifications();
  const {user} = useAppSelector(state => state.user);

  const {data: eventNotifications} = useGetNotificationsQuery({
    id: user?.id,
    data_type: 'event',
    notification_type: 'main',
    viewed: false
  }, {skip: !user?.id});

  useEffect(() => {
    if (routeEvent) {
      item?.map(i => {
        i?.events.map(event => {
          if (event?.id.toString() === routeEvent) {
            if (event.status) setEventModal(true);
            setSelectedEvent(event);
          }
        });
      });
    }
  }, []);

  const statusText = status => {
    switch (status) {
      case 'CREATED':
        return t('created');
      case 'PROVIDER_CHANGE':
        return t('PROVIDER_CHANGE');
      case 'CLIENT_CHANGE':
        return t('CLIENT_CHANGE');
      case 'WAITING_FOR_PAYMENT':
        return t('WAITING_FOR_PAYMENT');
      case 'ACTIVE':
        return t('ACTIVE');
      case 'COMPLETED':
        return t('COMPLETED');
      case 'CANCELED':
        return t('CANCELED');
      default:
        return t('created');
    }
  };

  const onPressHandler = item => {
    setEventModal(true);
    setSelectedEvent(item);
  };
  const renderEvent = ({item}) => (
    <KeyboardAvoidingView behavior="position">
      <View>
        <View>
          <View style={styles.dateHeader}>
            <Text style={styles.dateText}>{item.date}</Text>
            <Text style={styles.totalText}>{item.total}</Text>
          </View>

          <View
            style={{
              gap: 10,
            }}>
            {item?.events?.map(
              i =>
                status.includes(i.status) && (
                  <Pressable
                    key={i.id}
                    onPress={() => {
                      if (eventNotifications?.flatMap(i => i?.data?.id).indexOf(i.id) > -1) {
                        eventMarkAsRead(i.id)
                      }
                      onPressHandler(i);
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                      }}>
                      {eventNotifications?.flatMap(i => i?.data?.id).indexOf(i.id) > -1 ? (
                        <View style={{
                          width: 10,
                          height: 10,
                          backgroundColor: COLORS.redColor,
                          position: 'absolute',
                          borderRadius: 10,
                          right: 10,
                          top: 0,
                        }} />
                      ) : ''}
                      <View
                        style={{
                          width: 10,
                          // height: 40,
                          backgroundColor: i.selectedColor || COLORS.redColor,
                          marginRight: 4,
                          borderRadius: 2,
                        }}
                      />
                      <View>
                        <View style={styles.itemContainer}>
                          <Text style={styles.codeText}>{t('service')}: {i.name}</Text>
                          <View style={styles.row}>
                            <Text style={styles.paidText}>
                              ✔ {statusText(i.status)}
                            </Text>
                            <Text style={styles.amountText}>
                              {(+i.amount).toLocaleString('ru')}{' '}
                              {i.currency === 'USD' ? '$' : 'UZS'}
                            </Text>
                          </View>
                          <View
                            style={{
                              justifyContent: 'space-between',
                              flexDirection: 'row',
                            }}>
                            <Text style={styles.timeText}>
                              • {t('startTime')}: {i.start_time}
                            </Text>
                            <Text style={styles.timeText}>
                              • {t('endTime')}: {i.end_time}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>
                    {i.status === 'CLIENT_CHANGE' ? (
                      <LinearGradient
                        colors={[
                          COLORS.greenColor + '00',
                          COLORS.greenColor + 'ff',
                        ]}
                        start={{x: 1, y: 0}}
                        end={{x: 1, y: 0.2}}
                        style={{
                          height: 50,
                          backgroundColor: COLORS.greenColor,
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderBottomStartRadius: 20,
                          borderBottomEndRadius: 20,
                          overflow: 'hidden',
                        }}>
                        <Text
                          style={{
                            color: COLORS.mainColor,
                            fontSize: 16,
                          }}>
                          {t('needAccept')}
                        </Text>
                      </LinearGradient>
                    ) : i.status === 'WAITING_FOR_PAYMENT' ? (
                      <LinearGradient
                        colors={[
                          COLORS.greenColor + '00',
                          COLORS.greenColor + 'ff',
                        ]}
                        start={{x: 1, y: 0}}
                        end={{x: 1, y: 0.2}}
                        style={{
                          backgroundColor: COLORS.greenColor,
                          height: 50,
                          justifyContent: 'center',
                          alignItems: 'center',
                          borderBottomStartRadius: 20,
                          borderBottomEndRadius: 20,
                          overflow: 'hidden',
                        }}>
                        <Text
                          style={{
                            color: COLORS.mainColor,
                            fontSize: 16,
                          }}>
                          {t('needPrepayment')}
                        </Text>
                        <View
                          style={{
                            justifyContent: 'space-between',
                            flexDirection: 'row',
                            width: width,
                            paddingHorizontal: 20,
                          }}>
                          <Text
                            style={{
                              color: COLORS.mainColor,
                              fontStyle: 'italic',
                            }}>
                            {t('deadline')}:
                            {new Date(i.prepayment_deadline)?.toLocaleString(
                              'ru',
                            )}
                          </Text>
                          <Text
                            style={{
                              color: COLORS.mainColor,
                              fontStyle: 'italic',
                            }}>
                            {t('amount')}:{(+i.prepayment)?.toLocaleString('ru')}{' '}
                            {i.currency === 'USD' ? '$' : 'UZS'}
                          </Text>
                        </View>
                      </LinearGradient>
                    ) : (
                      ''
                    )}
                  </Pressable>
                ),
            )}
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
  return (
    <>
      <FlatList
        data={item}
        keyExtractor={event => event.date}
        renderItem={renderEvent}
        contentContainerStyle={{paddingBottom: 100}}
        nestedScrollEnabled={true}
        scrollEnabled={true}
        horizontal={false}
        showsVerticalScrollIndicator={false}
        shouldCancelWhenOutside={false}
      />
      {eventModal && (
        <CalendarEventModal
          setModalVisible={setEventModal}
          isModalVisible={eventModal}
          event={selectedEvent}
          setRouteEvent={setRouteEvent}
        />
      )}
    </>
  );
};
export default memo(CalendarReserveItem);
const styles = StyleSheet.create({
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 3,
    backgroundColor: '#f0f0f0',
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'gray',
  },
  itemContainer: {
    paddingHorizontal: 15,
    paddingVertical: 2,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    width: width - 15,
  },
  codeText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  paidText: {
    color: 'green',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  timeText: {
    marginTop: 5,
    color: 'gray',
  },
  button: {
    backgroundColor: '#FF4081',
    padding: 15,
    alignItems: 'center',
    margin: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  colorIndicator: {
    width: 10,
    height: 40,
    marginRight: 4,
    borderRadius: 2,
  },
  eventContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
    alignItems: 'center',
  },
});
