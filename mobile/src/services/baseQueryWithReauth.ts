import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {BASE_URL} from "@/config";
import {useAppContext} from "@/providers/context/context.tsx";

export const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers) => {
    if (accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
      headers.set('provider-id', providerId);
    }
    return headers;
  }
}); 
