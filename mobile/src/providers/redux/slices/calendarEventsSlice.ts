import { serviceProvidersApi } from '@/services/slices/servicePorvider';

export const CalendarEventsSlice = serviceProvidersApi.injectEndpoints({
    endpoints: builder => ({
        getCalendarEvent: builder.query({
            query: ({language = 'ru', token, id}) => {
                return {
                    url: `/calendar-events/${id}/`,
                    method: 'Get',
                    headers: {
                        Authorization: 'Bearer ' + token,
                    },
                    params: {lang: language},
                };
            },
            providesTags: ['calendarEvent']
        }),
        getCalendarEvents: builder.query({
            query: ({language = 'ru', token}) => {
                return {
                    url: '/calendar-event/by_dates/',
                    method: 'Get',
                    headers: {
                        Authorization: 'Bearer ' + token,
                    },
                    params: {lang: language},
                };
            },
            providesTags: ['calendarEvent']
        }),
        getCalendarEventsByDate: builder.query({
            query: ({language = 'ru', token, providerId, startDate}) => {
                let url = `/calendar-events/by_dates/?service_provider=${providerId}`
                if (startDate) {
                    url += `&start_date=${startDate}`;
                }
                return {
                    url: url,
                    method: 'Get',
                    headers: {
                        Authorization: 'Bearer ' + token,
                    },
                    // params: {lang: language},
                };
            },
            providesTags: ['calendarEvent']
        }),
        acceptApplication: builder.mutation({
            query: ({data, token, id}) => {
                return {
                    url: `/calendar-event/${id}/apply_client`,
                    method: 'Post',
                    headers: {
                        Authorization: 'Bearer ' + token,
                    },
                    body: data,
                };
            },
            invalidatesTags: ['calendarEvent']
        }),
        cancelApplication: builder.mutation({
            query: ({data, token, id}) => {
                return {
                    url: `/calendar-event/${id}/cancel_client`,
                    method: 'Post',
                    headers: {
                        Authorization: 'Bearer ' + token,
                    },
                    body: data,
                };
            },
            invalidatesTags: ['calendarEvent']
        }),
    }),
    overrideExisting: true
});

export const {
    useGetCalendarEventQuery,
    useGetCalendarEventsQuery,
    useAcceptApplicationMutation,
    useCancelApplicationMutation,
    useGetCalendarEventsByDateQuery,
} = CalendarEventsSlice;
