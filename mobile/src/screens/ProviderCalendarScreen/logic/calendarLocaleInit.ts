import {LocaleConfig} from "react-native-calendars";

interface CalendarLocaleData {
    monthNames: string[];
    monthNamesShort: string[];
    dayNames: string[];
    dayNamesShort: string[];
    today: string;
}

export class CalendarLocale {
    private $locales: Record<string, CalendarLocaleData>
    private $currentLocale: string;

    constructor() {
        this.$locales = {
            ru: {
                monthNames: [
                    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
                ],
                monthNamesShort: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
                dayNames: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
                dayNamesShort: ['Пн.', 'Вт.', 'Ср.', 'Чт.', 'Пт.', 'Сб.', 'Вск.'],
                today: '',
            },
            uz: {
                monthNames: [
                    'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
                    'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr',
                ],
                monthNamesShort: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'],
                dayNames: ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'],
                dayNamesShort: ['Dsh.', 'Ssh.', 'Chr.', 'Psh.', 'Jum.', 'Shb.', 'Yak.'],
                today: '',
            },
        }

        this.$currentLocale = 'ru'
        this.initializeLocale();
    }

    private initializeLocale(): void {
        LocaleConfig.locales[this.$currentLocale] = this.$locales[this.$currentLocale] || {};
        LocaleConfig.defaultLocale = this.$currentLocale;
    }

    public setLocale(locale: string): void {
        if (this.$locales[locale]) {
            this.$currentLocale = locale;
            LocaleConfig.locales[this.$currentLocale] = this.$locales[this.$currentLocale];
            LocaleConfig.defaultLocale = this.$currentLocale;
        } else {
            console.warn(`calendarLocale Нет такого языка.`);
        }
    }
}
