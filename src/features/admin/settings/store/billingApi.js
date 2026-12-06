import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const billingApi = createApi({
	reducerPath: 'billingApi',
	baseQuery: fetchBaseQuery({
		baseUrl: import.meta.env.VITE_BASE_URL,
		credentials: 'include',
	}),
	tagTypes: ['Billing'],
	endpoints: (build) => ({
		getBillingDetails: build.query({
			query: () => ({
				url: 'billing/me',
				method: 'GET',
			}),
			providesTags: ['Billing'],
		}),
	}),
});

export const { useGetBillingDetailsQuery } = billingApi;