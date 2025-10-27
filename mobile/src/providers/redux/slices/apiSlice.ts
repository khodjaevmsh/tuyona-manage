import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BASE_URL} from '@/config';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  // refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: ['WishList', 'ServiceProvider', 'Feedback', 'Application', 'calendarEvent'],
  endpoints: builder => ({
    categories: builder.query({
      query: (language = 'ru') => {
        return {
          url: '/homepage/',
          method: 'Get',
          params: {lang: language},
        };
      },
    }),
    homeData: builder.query({
      query: (language = 'ru') => {
        return {
          url: '/homepage/',
          method: 'Get',
          params: {lang: language},
        };
      },
    }),
    advBanners: builder.query({
      query: () => {
        return {url: '/banners/', method: 'Get'};
      },
    }),
    addFcmDevice: builder.mutation({
      query: ({data, token}) => {
        return {
          url: `/partner-users/devices/`,
          method: 'Post',
          headers: {
            Authorization: 'Bearer ' + token,
          },
          body: data,
        };
      },
    }),
  }),
});

export const {useHomeDataQuery, useAdvBannersQuery, useCategoriesQuery, useAddFcmDeviceMutation} =
  apiSlice;
