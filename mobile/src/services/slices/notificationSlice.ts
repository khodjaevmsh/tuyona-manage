import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {NOTIFICATION_BASE_URL} from "@/config";

export const notificationSlice = createApi({
  reducerPath: 'api1',
  baseQuery: fetchBaseQuery({baseUrl: NOTIFICATION_BASE_URL}),
  // refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: ["Notification"],
  endpoints: builder => ({
    getNotifications: builder.query({
      query: (params) => {
        return {
          url: `/notifications/`,
          params: params,
          method: 'Get',
        };
      },
      providesTags: ['Notification']
    }),
    getNotificationStats: builder.query({
      query: (params) => {
        return {
          url: `/notifications/stats/`,
          params: params,
          method: 'Get',
        };
      },

      providesTags: ['Notification']
    }),
    markAsView: builder.mutation({
      query: ({notificationId}) => {
        return {
          url: `/notifications/${notificationId}/view/`,
          method: 'PUT',
        };
      },
      invalidatesTags: ['Notification'],
    }),
    markAsViewApplication: builder.mutation({
      query: ({applicationId}) => {
        return {
          url: `/notifications/${applicationId}/application_view/`,
          method: 'PUT',
        };
      },
      invalidatesTags: ['Notification'],
    }),
    markAsViewEvent: builder.mutation({
      query: ({eventId}) => {
        return {
          url: `/notifications/${eventId}/event_view/`,
          method: 'PUT',
        };
      },
      invalidatesTags: ['Notification'],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetNotificationStatsQuery,
  useMarkAsViewMutation,
  useMarkAsViewApplicationMutation,
  useMarkAsViewEventMutation
} = notificationSlice;
