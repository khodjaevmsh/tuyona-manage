import {apiSlice} from './apiSlice';

const feedbackSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getProviderFeedback: builder.query({
      query: id => `/service-providers/${id}/reviews/`,
      providesTags: (result, error, id) => [{type: 'Feedback', id}],
    }),
    leaveFeedback: builder.mutation({
      query: ({token, feedback}) => {
        return {
          url: `/user-reviews/`,
          method: 'Post',
          headers: {
            Authorization: 'Bearer ' + token,
          },
          body: {
            service_provider: feedback.providerId,
            rating: feedback.rating.toString(),
            comment: feedback.comment,
          },
        };
      },
      invalidatesTags: (result, error, {feedback}) => [
        {type: 'Feedback', id: feedback.providerId},
        {type: 'ServiceProvider'},
      ],
    }),
  }),
  overrideExisting: true,
});

export const {useLeaveFeedbackMutation, useGetProviderFeedbackQuery} =
  feedbackSlice;
