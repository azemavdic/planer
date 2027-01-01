import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// put: 'kuca', 'mama', 'posao' ili 'racun/<tip>'
export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  tagTypes: ['Lista'],
  endpoints: (build) => ({
    lista: build.query({
      query: (put) => put,
      transformResponse: (odgovor, meta, put) =>
        odgovor.user[put.split('/').pop()],
      providesTags: (rezultat, greska, put) => [{ type: 'Lista', id: put }],
    }),
    dodaj: build.mutation({
      query: ({ put, podaci }) => ({ url: put, method: 'POST', body: podaci }),
      invalidatesTags: (r, e, { put }) => [{ type: 'Lista', id: put }],
    }),
    izmijeni: build.mutation({
      query: ({ put, id, podaci }) => ({
        url: `${put}/${id}`,
        method: 'PUT',
        body: podaci,
      }),
      invalidatesTags: (r, e, { put }) => [{ type: 'Lista', id: put }],
    }),
    obrisi: build.mutation({
      query: ({ put, id }) => ({ url: `${put}/${id}`, method: 'DELETE' }),
      invalidatesTags: (r, e, { put }) => [{ type: 'Lista', id: put }],
    }),
  }),
})

export const {
  useListaQuery,
  useDodajMutation,
  useIzmijeniMutation,
  useObrisiMutation,
} = api
