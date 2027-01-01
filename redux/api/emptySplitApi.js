import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const emptySplitApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
  }),

  tagTypes: [
    'Posao',
    'Kuca',
    'Mama',
    'Struja',
    'Voda',
    'Smece',
    'Mobitel',
    'Kablovska',
    'Iptv',
  ],
  endpoints: () => ({}),
})
