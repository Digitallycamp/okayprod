import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const addProductApi = createApi({
  reducerPath: 'addProductApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
    credentials: 'include',
  }),
  tagTypes: ['Product', 'Transaction'], // Add Transaction here
  endpoints: (build) => ({
    getProducts: build.query({
      query: () => ({ url: '/products', method: 'GET' }),
      providesTags: ['Product'],
    }),
    getProductById: build.query({
      query: (id) => ({ url: `/products/${id}`, method: 'GET' }),
      providesTags: (result, error, id) => [{ type: 'Product', id }],
    }),
    createProduct: build.mutation({
      query: (formData) => ({ url: '/products/create', method: 'POST', body: formData }),
      invalidatesTags: ['Product'],
    }),
    // ADD THIS NEW MUTATION
    createTransaction: build.mutation({
      query: (transactionData) => ({
        url: '/transactions',
        method: 'POST',
        body: transactionData,
      }),
      invalidatesTags: ['Transaction'], // This will refresh billing/transactions if they are listening
    }),
  }),
});

export const {
  useCreateProductMutation,
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateTransactionMutation, // Export it
} = addProductApi;