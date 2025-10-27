import React, {useEffect, useState} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import {TabNavigationStack} from './types';

import {useTranslation} from 'react-i18next';
import ProfileStack from './ProfileStack';

import CustomTabBar from '@/components/CustomTabBar/CustomTabBar';
import {View} from 'react-native';

import {SVGs} from "@shared/SVGs.tsx";

import MainNavigation from './MainNavigation';
import ApplicationsScreen from '@/screens/ApplicationsScreen/ApplicationsScreen.tsx';
import {useAppContext} from '@/providers/context/context.tsx';
import {
  useGetApplicationsQuery,
  useGetEventsQuery,
} from '@/services/slices/servicePorvider.ts';
import ProviderCalendarTab from '@/screens/ProviderCalendarScreen/ProviderCalendarTab.tsx';
import SalesScreen from '@/screens/SaleScreen/SalesScreen.tsx';
import {useNotifications} from "@/providers/context/useNotifications.tsx";
import {COLORS} from "@/theme/theme.ts";
import {useGetNotificationsQuery, useGetNotificationStatsQuery} from "@/services/slices/notificationSlice.ts";
import {useAppSelector} from "@/providers/redux/type.ts";

const Tab = createBottomTabNavigator<TabNavigationStack>();

const TabNavigation = () => {
  const {t} = useTranslation();
  // const {cart} = useAppSelector(state => state.cart);
  const {accessToken, providerId} = useAppContext();
  const [calendarBadge, setCalendarBadge] = useState(false);
  const [calendarNotificationBadge, setCalendarNotificationBadge] = useState(false);

  const {user} = useAppSelector(state => state.user);
  const {data: notificationsStats} = useGetNotificationStatsQuery({
    id: user?.id
  }, {skip: !user?.id});
  const {data: applicationNotifications} = useGetNotificationsQuery({
    id: user?.id,
    data_type: 'application',
    notification_type: 'main',
    viewed: false
  }, {skip: !user?.id});
  const {data: applications, refetch: refetchApplication} =
    useGetApplicationsQuery({
      token: accessToken,
      partnerId: providerId,
    });
  const {data: reservedDays} = useGetEventsQuery(
    {
      providerId: providerId,
      token: accessToken,
    },
    {
      skip: providerId === undefined,
    },
  );

  const STATUSES = ['CLIENT_CHANGE', 'WAITING_FOR_PAYMENT'];
  useEffect(() => {
    console.log(notificationsStats);
    let _ = false;
    let notification_count = 0;
    if (reservedDays) {
      notification_count = notificationsStats?.stats?.filter((item: any) => item?.type === 'event' && (item?.status === 'CLIENT_CHANGE' || item?.status === 'WAITING_FOR_PAYMENT')).flatMap((item: any) => item?.count).reduce((a: number, b: number) => a + b, 0)
    }
    if (!_) {
      setCalendarBadge(false);
    }
    if (notification_count > 0) {
      setCalendarNotificationBadge(true);
    } else {
      setCalendarNotificationBadge(false);
    }
  }, [reservedDays]);


  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <CustomTabBar {...props} />}
      initialRouteName="Main"
      detachInactiveScreens={false}>
      <Tab.Screen
        name="Main"
        component={MainNavigation}
        options={{
          title: `${t('mainScreen')}`,
          tabBarIcon: focused => {
            return <View>{focused ? <SVGs.HomeIcon/> : <SVGs.InActiveHomeIcon/>}</View>;
          },
        }}
      />

      <Tab.Screen
        name="Calendar"
        component={ProviderCalendarTab}
        options={{
          title: `${t('calendar')}`,
          tabBarBadgeDot: calendarBadge,
          badgeColor: calendarNotificationBadge ? COLORS.redColor : COLORS.lightGray,
          tabBarIcon: focused => {
            return (
              <View>
                {focused ? (
                  <SVGs.CalendarTabActiveIcon/>
                ) : (
                  <SVGs.CalendarInActiveTabIcon/>
                )}
              </View>
            );
          },
        }}
      />

      <Tab.Screen
        name="Sales"
        component={SalesScreen}
        options={{
          title: `${t(`discounts`)}`,
          tabBarIcon: focused => {
            return (
              <View>
                {focused ? <SVGs.SaleTabActiveIcon/> : <SVGs.SaleTabInActiveIcon/>}
              </View>
            );
          },
        }}
      />

      <Tab.Screen
        name="Application"
        component={ApplicationsScreen}
        options={({route}) => ({
          title: `${t('applications')}`,
          tabBarBadge: applications?.length,
          badgeColor: notificationsStats?.stats?.filter((item: any) => item?.type === 'event')?.flatMap((item: any) => item?.count).reduce((a: number, b: number) => a + b, 0) > 0 ? COLORS.redColor : COLORS.lightGray,
          tabBarIcon: focused => {
            return (
              <View>
                {focused ? <SVGs.ApplicationIcon/> : <SVGs.InActiveApplicationIcon/>}
              </View>
            );
          },
        })}
      />

      <Tab.Screen
        name="ProfileStack"
        component={ProfileStack}
        options={{
          title: `${t('profile')}`,
          tabBarIcon: focused => {
            return (
              <View>
                {focused ? <SVGs.SettingTabIcon/> : <SVGs.InActiveSettingsTabIcon/>}
              </View>
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
