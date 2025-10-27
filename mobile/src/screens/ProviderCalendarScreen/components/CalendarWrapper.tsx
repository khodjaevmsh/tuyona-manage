import React, {memo} from 'react';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {COLORS} from '@/theme/theme';
import {useTranslation} from "react-i18next";

const CalendarWrapper = memo(
  ({currentMonth, markedDates, onDayPress, onMonthChange}) => {

    const {t} = useTranslation()


    LocaleConfig.locales['ru'] = {
      monthNames: [
        t('Январь'),
        t('Февраль'),
        t('Март'),
        t('Апрель'),
        t('Май'),
        t('Июнь'),
        t('Июль'),
        t('Август'),
        t('Сентябрь'),
        t('Октябрь'),
        t('Ноябрь'),
        t('Декабрь'),
      ],
      monthNamesShort: [
        t('Янв'),
        t('Фев'),
        t('Мар'),
        t('Апр'),
        t('Май'),
        t('Июн'),
        t('Июл'),
        t('Авг'),
        t('Сен'),
        t('Окт'),
        t('Ноя'),
        t('Дек'),
      ],
      dayNames: [
        t('Воскресенье'),
        t('Понедельник'),
        t('Вторник'),
        t('Срела'),
        t('Четверг'),
        t('Пятница'),
        t('Суббота'),
      ],
      dayNamesShort: [
        t('Вс.'),
        t('Пон.'),
        t('Вт.'),
        t('Ср.'),
        t('Чт.'),
        t('Пт.'),
        t('Сб.'),
      ],
      today: "Aujourd'hui",
    };

    LocaleConfig.defaultLocale = 'ru';

    return (
      <Calendar
        current={currentMonth}
        hideExtraDays
        onDayPress={day => onDayPress(day.dateString)}
        onMonthChange={onMonthChange}
        theme={{
          todayBackgroundColor: null,
          backgroundColor: 'transparent',
          calendarBackground: 'transparent',
          textSectionTitleColor: COLORS.blackColor,
          todayTextColor: COLORS.blueColor,
          dayTextColor: COLORS.blueColor,
          arrowColor: COLORS.redColor,
          agendaTodayColor: COLORS.blueColor,
          selectedDayTextColor: '#ffffff',
          monthTextColor: COLORS.redColor,
          'stylesheet.day.basic': {
            selected: {
              backgroundColor: COLORS.redColor,
              borderRadius: 18,
              borderBottomLeftRadius: 0,
            },
            today: {backgroundColor: 'transparent'},
            selectedDot: {
              backgroundColor: COLORS.redColor,
              borderRadius: 18,
              borderBottomLeftRadius: 0,
            },
            dot: {backgroundColor: COLORS.redColor},
          },
        }}
        markingType="multi-dot"
        markedDates={markedDates}
      />
    );
  },
);

export default CalendarWrapper;
