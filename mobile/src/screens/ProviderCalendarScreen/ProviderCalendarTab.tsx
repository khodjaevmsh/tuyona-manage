import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  KeyboardAvoidingView,
} from 'react-native';
import {TabView, SceneMap, TabBar} from 'react-native-tab-view';
import ProviderCalendarScreen from './ProviderCalendarScreen';
import React, {useEffect, useState} from 'react';
import {COLORS} from '@/theme/theme';
import CalendarReserveItem from './components/CalendarReserveItem';
import {useAppContext} from '@/providers/context/context';
import useProviderInfo from '@/common/hooks/useProviderInfo';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useRoute} from '@react-navigation/native';
import {useGetEventsQuery} from '@/services/slices/servicePorvider';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {SVGs} from "@shared/SVGs.tsx";

import {useNotifications} from '@/providers/context/useNotifications.tsx';
import {useAppSelector} from "@/providers/redux/type.ts";
import {useGetNotificationsQuery, useGetNotificationStatsQuery} from "@/services/slices/notificationSlice.ts";
import {useTranslation} from "react-i18next";

export default function ProviderCalendarTab() {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const {t} = useTranslation()

  const {accessToken, providerId} = useAppContext();
  const {loading, serviceProvider} = useProviderInfo(providerId);
  const [markedDates, setMarkedDates] = useState({});
  const [routeEvent, setRouteEvent] = useState();
  const route = useRoute();
  const [calendarBadge, setCalendarBadge] = useState(0);
  const [calendarNotificationBadge, setCalendarNotificationBadge] =
    useState(false);
  const {user} = useAppSelector(state => state.user);
  const {data: notificationsStats} = useGetNotificationStatsQuery({
    id: user?.id
  }, {skip: !user?.id});
  const {
    data: reservedDays,
    isLoading,
    isFetching,
  } = useGetEventsQuery(
    {
      providerId: providerId,
      token: accessToken,
    },
    {
      skip: providerId === undefined,
    },
  );
  useEffect(() => {
    let _ = false;
    let temp = false;
    let notification_count = 0;
    if (reservedDays) {
      notification_count = notificationsStats?.stats
        ?.filter(
          (item: any) =>
            item?.type === 'event' &&
            (item?.status === 'CLIENT_CHANGE' ||
              item?.status === 'WAITING_FOR_PAYMENT'),
        )
        .flatMap((item: any) => item?.count)
        .reduce((a: number, b: number) => a + b, 0);
    }
    if (!_) {
      setCalendarBadge(notification_count);
    } else {
      setCalendarBadge(notification_count);
    }
    if (!temp) {
      setCalendarNotificationBadge(false);
    }
  }, [reservedDays]);
  useEffect(() => {
    if (route.params?.status) {
      if (
        ['CREATED', 'ACTIVE', 'PROVIDER_CHANGE'].includes(route.params?.status)
      ) {
        setIndex(1);
      }
      if (
        ['CLIENT_CHANGE', 'WAITING_FOR_PAYMENT'].includes(route.params?.status)
      ) {
        setIndex(2);
      }
      if (['CANCELED'].includes(route.params?.status)) {
        setIndex(3);
      }
      setRouteEvent(route.params?.id);
    }
  }, []);

  const renderScene = SceneMap({
    first: () => <ProviderCalendarScreen serviceProvider={serviceProvider} />,
    active: () => (
      <CalendarReserveItem
        item={filterByStatus(reservedDays, [
          'CREATED',
          'ACTIVE',
          'PROVIDER_CHANGE',
        ])}
        onPressFunc={() => {}}
        index={index}
        status={['CREATED', 'ACTIVE', 'PROVIDER_CHANGE']}
        routeEvent={routeEvent}
        setRouteEvent={setRouteEvent}
      />
    ),
    pending: () => (
      <CalendarReserveItem
        item={filterByStatus(reservedDays, [
          'CLIENT_CHANGE',
          'WAITING_FOR_PAYMENT',
        ])}
        onPressFunc={() => {}}
        index={index}
        status={['CLIENT_CHANGE', 'WAITING_FOR_PAYMENT']}
        routeEvent={routeEvent}
        setRouteEvent={setRouteEvent}
      />
    ),
    canceled: () => (
      <CalendarReserveItem
        item={filterByStatus(reservedDays, ['CANCELED'])}
        status={['CANCELED']}
        index={index}
        onPressFunc={() => {}}
        routeEvent={routeEvent}
        setRouteEvent={setRouteEvent}
      />
    ),
  });
  const options = {
    first: {
      label: ({route, labelText, focused, color}) => (
        <KeyboardAvoidingView behavior="position">
          <View>
            {index === 0 ? (
              <SVGs.CalendarTabActiveIcon />
            ) : (
              <SVGs.CalendarInActiveTabIcon />
            )}
          </View>
        </KeyboardAvoidingView>
      ),
    },
    active: {
      label: ({route, labelText, focused, color}) => (
        <KeyboardAvoidingView behavior="position">
          <View>
            <Ionicons
              name={'checkmark-outline'}
              color={index === 1 ? COLORS.redColor : COLORS.lightGray}
              size={22}
            />
          </View>
        </KeyboardAvoidingView>
      ),
    },
    pending: {
      label: ({route, labelText, focused, color}) => (
        <KeyboardAvoidingView behavior="position">
          <View>
            {calendarBadge > 0 && (
              <View
                style={[
                  styles.badgeContainer,
                  {
                    backgroundColor: calendarNotificationBadge
                      ? COLORS.redColor
                      : COLORS.lightGray,
                  },
                ]}>
                <Text style={styles.badgeText}>{calendarBadge}</Text>
              </View>
            )}
            <Ionicons
              name={'hourglass-outline'}
              color={index === 2 ? COLORS.redColor : COLORS.lightGray}
              size={22}
            />
          </View>
        </KeyboardAvoidingView>
      ),
    },
    canceled: {
      label: ({route, labelText, focused, color}) => (
        <KeyboardAvoidingView behavior="position">
          <View>
            <Ionicons
              name={'ban-outline'}
              color={index === 3 ? COLORS.redColor : COLORS.lightGray}
              size={22}
            />
          </View>
        </KeyboardAvoidingView>
      ),
    },
  };
  const routes = [
    {key: 'first', title: t('calendar')},
    {key: 'active', title: t('active')},
    {key: 'pending', title: t('Expected')},
    {key: 'canceled', title: t('canceled')},
  ];

  useEffect(() => {
    if (isLoading) return;
    const newMarkedDates = reservedDays.reduce((acc, item) => {
      acc[item.date] = {
        dots: item.events?.map(event => ({
          key: event.id.toString(),
          color: event.selectedColor,
          selectedDotColor: COLORS.redColor,
        })),
      };
      return acc;
    }, {});
    setMarkedDates(prev => ({
      ...newMarkedDates,
    }));
  }, [reservedDays]);
  const filterByStatus = (data, status) => {
    return data.filter(entry => {
      if (
        entry?.events?.filter(event => status.includes(event.status)).length > 0
      ) {
        return entry;
      }
    });
  };
  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator color={COLORS.blueColor} size={20} />
      </View>
    );
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <TabView
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={newIndex => {
          if (newIndex === index) return;
          setIndex(newIndex);
        }}
        initialLayout={{width: layout.width}}
        options={options}
        renderTabBar={props => (
          <TabBar
            {...props}
            onTabPress={({route, preventDefault}) => {
              setIndex(routes.map(r => r.key).indexOf(route.key));
            }}
            pressColor="transparent" // Убирает цвет нажатия
            pressOpacity={1} // Держит непрозрачность на максимуме (без эффекта затемнения)
            indicatorStyle={{backgroundColor: 'transparent'}}
            style={{backgroundColor: 'white'}}
          />
        )}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  badgeContainer: {
    position: 'absolute',
    top: -10,
    right: -15,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
