import {apiSlice} from './apiSlice';

export const categoryFilterSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    categoryFilter: builder.query({
      query: ({
        queryParams,
        language,
        token,
      }: {
        queryParams: string;
        language: string;
        token: string | unknown;
      }) => {
        return {
          url: `/search-page/?search=${queryParams}`,
          method: 'Get',
          params: {lang: language},
          headers: {
            Authorization: token ? 'Bearer ' + token : '',
          },
        };
      },
    }),
    getListCategory: builder.query({
      query: ({
        queryParams,
        language,
        token,
      }: {
        queryParams: string;
        language: string;
        token: string | unknown;
      }) => {
        return {
          url: `/search-page/?search=${queryParams}`,
          method: 'Get',
          params: {lang: language},
          headers: {
            Authorization: token ? 'Bearer ' + token : '',
          },
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {useCategoryFilterQuery, useLazyGetListCategoryQuery} =
  categoryFilterSlice;
