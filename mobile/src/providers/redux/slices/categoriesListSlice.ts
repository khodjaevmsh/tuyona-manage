import {generateQueryParams} from '@/common/helpers/generateQueryParams';
import {apiSlice} from './apiSlice';

export const categoriesListSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    providersList: builder.query({
      query: ({
        id,
        language = 'ru',
        token,
        isHome = false,
        params = {},
        cityId,
      }) => {
        let initParams = {
          category: id,
          ...params,
        };

        if (isHome) {
          initParams['is_home'] = true;
        }
        const queryParams = generateQueryParams(initParams);

        return {
          url: cityId
            ? `/service-providers/${queryParams}&city=${cityId}`
            : `/service-providers/${queryParams}`,
          method: 'Get',
          headers: {
            Authorization: token ? 'Bearer ' + token : '',
            'Accept-Language': language,
          },
        };
      },
      providesTags: ['ServiceProvider', 'WishList'],
    }),
  }),
  overrideExisting: true,
});

export const {useProvidersListQuery} = categoriesListSlice;
