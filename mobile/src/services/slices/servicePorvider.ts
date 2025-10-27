import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {BASE_URL} from "@/config";

export const serviceProvidersApi = createApi({
  reducerPath: 'serviceProviderEdit',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  tagTypes: ['serviceProviders', 'serviceProvidersContacts', 'serviceProvidersPhotos', 'serviceProvidersCharacteristics',
    'Applications', 'calendarEvent', 'Card', 'Promotions', 'ContactTemplates', 'Cities', 'Categories', 'Tags',
    "servicePrices"],

  endpoints: (builder) => ({
    getColors: builder.query({
      query: ({params, token}) => ({
        url: '/colors/',
        params: params,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      providesTags: ['serviceProviders']
    }),
    getServiceProviders: builder.query({
      query: ({params, token}) => ({
        url: '/service-providers/',
        params: params,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      providesTags: ['serviceProviders', 'serviceProvidersContacts', 'serviceProvidersPhotos', 'serviceProvidersCharacteristics']
    }),
    getServiceProvidersWithFilters: builder.query({
      query: (params) => ({
        url: '/service-providers/with-filters/',
        params: params,
        method: 'GET'
      }),
      providesTags: ['serviceProviders']
    }),

    getServiceProvidersId: builder.query({
      query: ({id, token, language}) => ({
        url: `/service-providers/${id}/manage/`,
        method: 'GET',
        headers: {
          "Accept-Language": language,
          authorization: `Bearer ${token}`
        }
      }),
      providesTags: ['serviceProviders', 'serviceProvidersContacts', 'serviceProvidersPhotos', 'serviceProvidersCharacteristics']
    }),

    addServiceProviders: builder.mutation({
      query: ({body, token}) => ({
        url: '/service-providers/',
        method: 'POST',
        body: body
      }),
      invalidatesTags: ['serviceProviders']
    }),

    editServiceProviders: builder.mutation({
      query: ({ body, id, token }) => ({
        url: `/service-providers/${id}/`,
        method: 'PUT',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProviders']
    }),

    editServiceCityPrice: builder.mutation({
      query: ({ body, id, token, cityPriceId }) => ({
        url: `/service-providers/${id}/service-cities/${cityPriceId}/`,
        method: 'PUT',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: []
    }),

    editServiceProvidersWithoutUpdate: builder.mutation({
      query: ({ body, id }) => ({
        url: `/service-providers/${id}/`,
        method: 'PUT',
        body: body
      }),
    }),

    deleteServiceProviders: builder.mutation({
      query: (id) => ({
        url: `/service-providers/${id}/`,
        method: 'DELETE'
      }),
      invalidatesTags: ['serviceProviders']
    }),

    getServiceProvidersContacts: builder.query({
      query: (id) => ({
        url: `/service-providers/${id}/contacts/`,
        method: 'GET'
      }),
      providesTags: ['serviceProvidersContacts']
    }),

    getServiceProvidersContactsId: builder.query({
      query: ({ id, contactId }) => ({
        url: `/service-providers/${id}/contacts/${contactId}/`,
        method: 'GET'
      }),
      providesTags: ['serviceProvidersContacts']
    }),

    addServiceProvidersContacts: builder.mutation({
      query: ({ id, body, token }) => ({
        url: `/service-providers/${id}/contacts/`,
        method: 'POST',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProvidersContacts']
    }),

    editServiceProvidersContacts: builder.mutation({
      query: ({ body, id, contactId, token }) => ({
        url: `/service-providers/${id}/contacts/${contactId}/`,
        method: 'PUT',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProvidersContacts']
    }),

    deleteServiceProvidersContacts: builder.mutation({
      query: ({ id, contactId, token }) => ({
        url: `/service-providers/${id}/contacts/${contactId}/`,
        method: 'DELETE',
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProvidersContacts']
    }),

    addServiceProvidersContactsWithoutTags: builder.mutation({
      query: ({ id, body }) => ({
        url: `/service-providers/${id}/contacts/`,
        method: 'POST',
        body: body
      }),
      invalidatesTags: ['serviceProvidersContacts']
    }),

    editServiceProvidersContactsWithoutTags: builder.mutation({
      query: ({ body, id, contactId }) => ({
        url: `/service-providers/${id}/contacts/${contactId}/`,
        method: 'PUT',
        body: body
      }),
    }),

    deleteServiceProvidersContactsWithoutTags: builder.mutation({
      query: ({ id, contactId }) => ({
        url: `/service-providers/${id}/contacts/${contactId}/`,
        method: 'DELETE'
      }),
      invalidatesTags: ['serviceProvidersContacts']
    }),

    addServiceCategory: builder.mutation({
      query: ({ body, token }) => ({
        url: `/service-categories/`,
        method: 'POST',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProviders']
    }),

    editServiceCategory: builder.mutation({
      query: ({ body, id, token }) => ({
        url: `/service-categories/${id}/`,
        method: 'PUT',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProviders']
    }),

    deleteServiceCategory: builder.mutation({
      query: ({ id, token }) => ({
        url: `/service-categories/${id}/`,
        method: 'DELETE',
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProvidersContacts']
    }),

    getServiceProvidersContactTypes: builder.query({
      query: () => ({
        url: `/service-providers/contact-types/`,
        method: 'GET'
      })
    }),

    getServiceProvidersPhotos: builder.query({
      query: (id) => ({
        url: `/service-providers/${id}/photos/`,
        method: 'GET'
      }),
      providesTags: ['serviceProvidersPhotos']
    }),

    addServiceProvidersPhotos: builder.mutation({
      query: ({ id, body, token }) => ({
        url: `/service-providers/${id}/photos/`,
        method: 'POST',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProvidersPhotos']
    }),

    editServiceProvidersPhotos: builder.mutation({
      query: ({ body, id, photoId, token}) => ({
        url: `/service-providers/${id}/photos/${photoId}/`,
        method: 'PUT',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
    }),

    deleteServiceProvidersPhotos: builder.mutation({
      query: ({ id, photoId, token }) => ({
        url: `/service-providers/${id}/photos/${photoId}/`,
        method: 'DELETE',
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProvidersPhotos']
    }),

    getServiceProvidersCharacteristics: builder.query({
      query: (id) => ({
        url: `/service-providers/${id}/characteristics/`,
        method: 'GET'
      }),
      providesTags: ['serviceProvidersCharacteristics', 'serviceProviders']
    }),

    getServiceProvidersCharacteristicsId: builder.query({
      query: ({ id, characteristicId }) => ({
        url: `/service-providers/${id}/characteristics/${characteristicId}/`,
        method: 'GET'
      }),
      providesTags: ['serviceProvidersCharacteristics']
    }),

    editServiceProvidersCharacteristics: builder.mutation({
      query: ({ body, id, characteristicId, token }) => ({
        url: `/service-providers/${id}/characteristics/${characteristicId}/`,
        method: 'PUT',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProvidersCharacteristics', 'serviceProviders']
    }),
    getService: builder.query({
      query: ({id, token}) => ({
        url: `services/${id}/`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      providesTags: ['serviceProviders']
    }),
    addServices: builder.mutation({
      query: ({body, token}) => ({
        url: 'services/',
        method: 'POST',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProviders']
    }),

    editServices: builder.mutation({
      query: ({ body, id, token }) => ({
        url: `services/${id}/`,
        method: 'PUT',
        body: body,
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProviders']
    }),
    deleteServices: builder.mutation({
      query: ({id, token}) => ({
        url: `services/${id}/`,
        method: 'DELETE',
        headers: {
          authorization: `Bearer ${token}`
        }
      }),
      invalidatesTags: ['serviceProviders']
    }),
    getApplications: builder.query({
      query: ({token, partnerId}) => ({
        url: `applications/`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      keepUnusedDataFor: 1,
      providesTags: ['Applications']
    }),
    acceptApplication: builder.mutation({
      query: ({id, body, token, partnerId}) => ({
        url: `applications/${id}/accept/`,
        body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['Applications', 'calendarEvent']
    }),
    cancelApplication: builder.mutation({
      query: ({id, token, partnerId}) => ({
        url: `applications/${id}/cancel/`,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['Applications', 'calendarEvent']
    }),
    getEventId: builder.query({
      query: ({id, token, partnerId}) => {
        return {
          url: `calendar-events/${id}/`,
          method: 'GET',
          headers: {
            authorization: `Bearer ${token}`,
            'provider-id': partnerId
          }
        }
      },
      providesTags: ['calendarEvent']
    }),
    addEvent: builder.mutation({
      query: ({body, token, partnerId}) => ({
        url: `calendar-events/`,
        body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['calendarEvent']
    }),
    editEvent: builder.mutation({
      query: ({id, body, token, partnerId}) => ({
        url: `calendar-events/${id}/`,
        body: body,
        method: 'PUT',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['calendarEvent']
    }),
    removeEvent: builder.mutation({
      query: ({id, token, partnerId}) => ({
        url: `calendar-events/${id}/`,
        method: 'DELETE',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['calendarEvent']
    }),
    getCards: builder.query({
      query: ({token, partnerId}) => ({
        url: `provider-card/?service_provider=${partnerId}`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      providesTags: ['Card']
    }),
    addCard: builder.mutation({
      query: ({body, token}) => ({
        url: `provider-card/`,
        body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      invalidatesTags: ['Card']
    }),
    editCard: builder.mutation({
      query: ({id, body, token, partnerId}) => ({
        url: `provider-card/${id}/`,
        body: body,
        method: 'PUT',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['Card']
    }),
    removeCard: builder.mutation({
      query: ({id, token, partnerId}) => ({
        url: `provider-card/${id}/`,
        method: 'DELETE',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['Card']
    }),
    getPromotions: builder.query({
      query: ({token, partnerId}) => ({
        url: `promotions/?service_provider=${partnerId}`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      providesTags: ['Promotions']
    }),
    addPromotion: builder.mutation({
      query: ({body, token}) => ({
        url: `promotions/`,
        body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      invalidatesTags: ['Promotions']
    }),
    editPromotion: builder.mutation({
      query: ({id, body, token}) => ({
        url: `promotions/${id}/`,
        body: body,
        method: 'PUT',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      invalidatesTags: ['Promotions']
    }),
    removePromotion: builder.mutation({
      query: ({id, token}) => ({
        url: `promotions/${id}/`,
        method: 'DELETE',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      invalidatesTags: ['Promotions']
    }),
    findProviderClient: builder.query({
      query: ({phone, token, partnerId}) => {
        return {
          url: `service-providers-clients/`,
        method: 'GET',
        params: {
          'phone_number': phone,
          'service_provider': partnerId,
        },
        headers: {
          Authorization: 'Bearer ' + token,
        },
        }
      },
    }),
    acceptCalendarEvent: builder.mutation({
      query: ({id, token, partnerId}) => ({
        url: `/calendar-events/${id}/accept/`,
        // body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['calendarEvent']
    }),
    activateCalendarEvent: builder.mutation({
      query: ({id, token, partnerId}) => ({
        url: `/calendar-events/${id}/activate/`,
        // body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['calendarEvent']
    }),
    completeCalendarEvent: builder.mutation({
      query: ({id, token, partnerId}) => ({
        url: `/calendar-events/${id}/complete/`,
        // body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
      }),
      invalidatesTags: ['calendarEvent']
    }),

    cancelCalendarEvent: builder.mutation({
      query: ({id, token, partnerId}) => {

        return {
          url: `/calendar-events/${id}/cancel/`,
        // body: body,
        method: 'POST',
        headers: {
          authorization: `Bearer ${token}`,
          'provider-id': partnerId
        }
        }
      },
      invalidatesTags: ['calendarEvent']
    }),
    getEvents: builder.query({
      query: ({token, providerId}) => ({
        url: `/calendar-events/by_dates/?service_provider=${providerId}`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      providesTags: ['calendarEvent']
    }),
    getContactTemplates: builder.query({
      query: ({token}) => ({
        url: `contact-templates/`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      providesTags: ['ContactTemplates']
    }),
    getCities: builder.query({
      query: ({token}) => ({
        url: `cities/`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      providesTags: ['Cities']
    }),
    getServicePrices: builder.query({
      query: ({id, token}) => ({
        url: `services/${id}/prices/`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      providesTags: [],
      keepUnusedDataFor: 0
    }),
    getCategories: builder.query({
      query: ({token}) => ({
        url: `provider-categories/`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      providesTags: ['Categories']
    }),
    getTags: builder.query({
      query: ({token}) => ({
        url: `tags/`,
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        }
      }),
      providesTags: ['Tags']
    }),
  })
});

export const {
  useGetServiceProvidersQuery,
  useGetColorsQuery,
  useGetServiceProvidersWithFiltersQuery,
  useGetServiceProvidersIdQuery,
  useAddServiceProvidersMutation,
  useDeleteServiceProvidersMutation,
  useEditServiceProvidersMutation,
  useEditServiceProvidersWithoutUpdateMutation,
  useGetServiceProvidersContactsQuery,
  useGetServiceProvidersContactsIdQuery,
  useAddServiceProvidersContactsMutation,
  useDeleteServiceProvidersContactsMutation,
  useEditServiceProvidersContactsMutation,
  useCompleteCalendarEventMutation,
  useAddServiceCategoryMutation,
  useEditServiceCategoryMutation,
  useDeleteServiceCategoryMutation,
  useAddServiceProvidersContactsWithoutTagsMutation,
  useEditServiceProvidersContactsWithoutTagsMutation,
  useDeleteServiceProvidersContactsWithoutTagsMutation,
  useGetServiceProvidersContactTypesQuery,
  useGetServiceProvidersPhotosQuery,
  useAddServiceProvidersPhotosMutation,
  useDeleteServiceProvidersPhotosMutation,
  useEditServiceProvidersPhotosMutation,
  useGetServiceProvidersCharacteristicsQuery,
  useGetServiceProvidersCharacteristicsIdQuery,
  useEditServiceProvidersCharacteristicsMutation,
  useGetServiceQuery,
  useAddServicesMutation,
  useEditServicesMutation,
  useDeleteServicesMutation,
  useGetApplicationsQuery,
  useAcceptApplicationMutation,
  useCancelApplicationMutation,
  useGetEventIdQuery,
  useAddEventMutation,
  useEditEventMutation,
  useRemoveEventMutation,
  useGetCardsQuery,
  useAddCardMutation,
  useEditCardMutation,
  useRemoveCardMutation,
  useLazyFindProviderClientQuery,
  useActivateCalendarEventMutation,
  useAcceptCalendarEventMutation,
  useCancelCalendarEventMutation,
  useEditServiceCityPriceMutation,
  useGetServicePricesQuery,
  useGetPromotionsQuery,
  useAddPromotionMutation,
  useEditPromotionMutation,
  useRemovePromotionMutation,
  useGetContactTemplatesQuery,
  useGetEventsQuery,
  useGetCitiesQuery,
  useGetCategoriesQuery,
  useGetTagsQuery,
  util: serviceProvidersApiUtils
} = serviceProvidersApi;
