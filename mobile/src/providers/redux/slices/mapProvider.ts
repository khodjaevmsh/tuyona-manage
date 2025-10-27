import {apiSlice} from './apiSlice';

export const mapProvidersSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    providersMapQuery: builder.query({
      query: ({language, token, id}) => {
        return {
          url: `/service-providers/?category=${id}&is_map=true`,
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
export const {useProvidersMapQueryQuery} = mapProvidersSlice;
