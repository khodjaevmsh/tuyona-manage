import {ActivityIndicator, Text, TouchableOpacity, View} from 'react-native';
import React, {memo, useCallback, useMemo, useState} from 'react';
import {LocaleConfig} from 'react-native-calendars';
import {COLORS, width} from '@/theme/theme';
import {ScrollView} from 'react-native';
import {StyleSheet} from 'react-native';
import {useAppContext} from '@/providers/context/context';
import ProviderCalendarModal from './components/ServiceCalendarModal.tsx';
import {Pressable} from 'react-native-gesture-handler';
import LottieView from 'lottie-react-native';
import {useGetCalendarEventsByDateQuery} from '@/providers/redux/slices/calendarEventsSlice.ts';
import {useGetEventsQuery} from '@/services/slices/servicePorvider.ts';
import CalendarWrapper from './components/CalendarWrapper.tsx';
import { useTranslation } from 'react-i18next';
import {CalendarLocale} from "@/screens/ProviderCalendarScreen/logic/calendarLocaleInit.ts";

new CalendarLocale();

const ProviderCalendarScreen = ({serviceProvider}) => {
  const {providerId} = useAppContext();
  const [selectedEvent, setSelectedEvent] = useState();
  const today = new Date().toJSON().split('T')[0];
  const [currentMonth, setCurrentMonth] = useState(today);
  const [selected, setSelected] = useState(today);
  const [isModalVisible, setModalVisible] = useState(false);
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const {
    data: reservedDays,
    isLoading: isLoadingEvents,
    isFetching,
    refetch,
  } = useGetEventsQuery(
    {
      providerId: providerId,
      token: accessToken,
    },
    {
      skip: providerId === undefined,
    },
  );

  const {data: reservedInfo, isLoading} = useGetCalendarEventsByDateQuery(
    {providerId: providerId, startDate: selected, token: accessToken},
    {
      skip: selected === undefined,
    },
  );
  const markedDatesMemo = useMemo(() => {
    if (!reservedDays) return {};
    return reservedDays.reduce((acc, item) => {
      acc[item.date] = {
        dots: item.events?.map(event => ({
          key: event.id.toString(),
          color: event.selectedColor,
          selectedDotColor: COLORS.redColor,
        })),
      };
      return acc;
    }, {});
  }, [reservedDays]);
  const markedDatesCombined = useMemo(() => {
    return {
      ...markedDatesMemo,
      [selected]: {selected: true},
    };
  }, [markedDatesMemo, selected]);

  const handleDayPress = useCallback(dateString => {
    setSelected(dateString);
  }, []);

  const handleMonthChange = useCallback(month => {
    setCurrentMonth(month.dateString);
  }, []);
  return (
    <>
      <ScrollView style={{backgroundColor: COLORS.mainColor, flex: 1}}>
        <View>
          <CalendarWrapper
            currentMonth={currentMonth}
            markedDates={markedDatesCombined}
            onDayPress={handleDayPress}
            onMonthChange={handleMonthChange}
          />
        </View>

        <View style={{marginVertical: 12, gap: 5, paddingBottom: 100}}>
          {isFetching ? (
            <>
              <ActivityIndicator size={16} color={COLORS.mainColor} />
            </>
          ) : (
            reservedInfo &&
            reservedInfo?.length > 0 &&
            reservedInfo[0]?.events.map((info, index) => {
              return (
                <Pressable
                  style={styles.itemContainer}
                  key={info.id}
                  onPress={() => {
                    setModalVisible(true);
                    setSelectedEvent(info);
                  }}>
                  <View
                    style={{
                      width: 4,
                      // height: 40,
                      backgroundColor: info.selectedColor || COLORS.redColor,
                      marginRight: 4,
                      borderRadius: 2,
                    }}
                  />
                  <View>
                    <Text style={styles.codeText}>{t('service')}: {info.name}</Text>
                    <View style={styles.row}>
                      {info.status === 'CREATED' && (
                        <Text style={styles.paidText}>✔ {t('created')}</Text>
                      )}

                      <Text style={styles.amountText}>
                        {(+info.amount).toLocaleString('ru')}{' '}
                        {info.currency === 'USD' ? '$' : t('sum')}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        width: width - 50,
                      }}>
                      <Text style={styles.timeText}>
                        • {t('startTime')}: {info.start_time}
                      </Text>
                      <Text style={styles.timeText}>
                        • {t('endTime')}: {info.end_time}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })
          )}
          {reservedInfo?.length === 0 ? (
            <View style={styles.animationWrapper}>
              <LottieView
                source={require('@/assets/animations/anim.json')} // Добавьте анимацию в папку assets
                autoPlay
                loop
                style={styles.animation}
              />
            </View>
          ) : (
            ''
          )}
        </View>
      </ScrollView>
        <ProviderCalendarModal
          providerId={providerId}
          services={serviceProvider?.services_by_category}
          initDate={selected}
          event={selectedEvent}
          isModalVisible={isModalVisible}
          setModalVisible={setModalVisible}
        />
      {selected && (
        <TouchableOpacity
          onPress={() => {
            setSelectedEvent(null);
            setModalVisible(true);
          }}
          style={{
            backgroundColor: COLORS.redColor,
            position: 'absolute',
            zIndex: 10000,
            bottom: 100,
            right: 10,
            paddingVertical: 10,
            paddingHorizontal: 18,
            borderRadius: 20,
          }}>
          <Text style={{color: COLORS.mainColor, fontSize: 16}}>{t('reservation')}</Text>
        </TouchableOpacity>
      )}
    </>
  );
};

export default memo(ProviderCalendarScreen);

const styles = StyleSheet.create({
  sliderImage: {
    width: width,
    height: 90,
  },
  social: {
    flexDirection: 'row',
    columnGap: 10,
    position: 'absolute',
    top: 40,
    right: width / 40,
    zIndex: 100,
  },
  userContainer: {
    paddingHorizontal: 8,
  },
  userWrapper: {
    position: 'absolute',
    top: -width / 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  animation: {
    width: 250,
    height: 250,
    marginBottom: 20,
    color: COLORS.blackColor,
  },
  user: {
    width: width / 4,
    aspectRatio: 1,
    backgroundColor: COLORS.mainColor,
    borderRadius: 20,
    borderBottomLeftRadius: 0,
    padding: 4,
  },
  userImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    borderBottomLeftRadius: 0,
  },
  name: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.blackColor,
  },
  short: {
    fontSize: 12,
    fontWeight: '300',
    color: COLORS.blackColor,
    marginBottom: 2,
  },
  itemContainer: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    flexDirection: 'row',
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
  animationWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
