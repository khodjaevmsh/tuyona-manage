import {apiSlice} from './apiSlice';

export const ApplicationSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getApplication: builder.query({
            query: ({language = 'ru', token, id}) => {
                return {
                    url: `/applications/${id}/`,
                    method: 'Get',
                    headers: {
                        Authorization: 'Bearer ' + token,
                    },
                    params: {lang: language},
                };
            },
            providesTags: ['Application']
        }),
    }),
    overrideExisting: true
});

export const {
    useGetApplicationQuery,
} = ApplicationSlice;
