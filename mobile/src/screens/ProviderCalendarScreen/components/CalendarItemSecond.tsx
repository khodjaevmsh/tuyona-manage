import React, {useEffect, useRef, useState} from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {BASE_URL} from '@/config';
import {useAppContext} from '@/providers/context/context';
import {CalendarReserveItem} from './CalendarReserveItem';
import {SceneMap, TabBar, TabView} from 'react-native-tab-view';
import {COLORS} from '@/theme/theme';
import {useGetEventsQuery} from '@/services/slices/servicePorvider';
import {useTranslation} from "react-i18next";
const initialLayout = {width: Dimensions.get('window').width};
const CalendarSecondItem = () => {
  const {t} = useTranslation()
  const {accessToken} = useAppContext();
  const {providerId} = useAppContext();
  const {data: reservedDays, isLoading} = useGetEventsQuery(
    {
      providerId: providerId,
      token: accessToken,
    },
    {
      skip: providerId === undefined,
    },
  );
  const renderScene = SceneMap({
    active: () => (
      <CalendarReserveItem
        item={filterByStatus(reservedDays, 'ACCEPTED')}
        onPressFunc={() => {}}
        index={index}
        status={'ACCEPTED'}
      />
    ),
    pending: () => (
      <CalendarReserveItem
        item={filterByStatus(reservedDays, 'CREATED')}
        onPressFunc={() => {}}
        index={index}
        status={'CREATED'}
      />
    ),
    canceled: () => (
      <CalendarReserveItem
        item={filterByStatus(reservedDays, 'CANCELED')}
        status={'CANCELED'}
        index={index}
        onPressFunc={() => {}}
      />
    ),
  });
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    {key: 'active', title: t('active')},
    {key: 'pending', title: t('Expected')},
    {key: 'canceled', title: t('canceled')},
  ]);

  const filterByStatus = (data, status) => {
    return data.filter(entry =>
      entry.events.filter(event => event.status === status),
    );
  };

  return (
    <View style={{flex: 1, marginTop: 20}}>
      <TabView
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={initialLayout}
        renderTabBar={props => (
          <TabBar
            {...props}
            indicatorStyle={{backgroundColor: COLORS.redColor}}
            style={{backgroundColor: 'white'}}
            activeColor={COLORS.redColor}
            inactiveColor="gray"
          />
        )}
      />
    </View>
  );
};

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
});

export default CalendarSecondItem;
