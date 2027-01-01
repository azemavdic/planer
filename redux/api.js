import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// path: 'home', 'mom', 'work' or 'bills/<type>'
export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  tagTypes: ['List'],
  endpoints: (build) => ({
    list: build.query({
      query: (path) => path,
      transformResponse: (response) => response.items,
      providesTags: (result, error, path) => [{ type: 'List', id: path }],
    }),
    create: build.mutation({
      query: ({ path, data }) => ({ url: path, method: 'POST', body: data }),
      invalidatesTags: (r, e, { path }) => [{ type: 'List', id: path }],
    }),
    update: build.mutation({
      query: ({ path, id, data }) => ({
        url: `${path}/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (r, e, { path }) => [{ type: 'List', id: path }],
    }),
    remove: build.mutation({
      query: ({ path, id }) => ({ url: `${path}/${id}`, method: 'DELETE' }),
      invalidatesTags: (r, e, { path }) => [{ type: 'List', id: path }],
    }),
  }),
})

export const {
  useListQuery,
  useCreateMutation,
  useUpdateMutation,
  useRemoveMutation,
} = api
