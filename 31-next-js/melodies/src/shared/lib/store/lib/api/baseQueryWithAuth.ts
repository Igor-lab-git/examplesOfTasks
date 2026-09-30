import {BaseQueryApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import type {FetchArgs} from '@reduxjs/toolkit/query'
import {getValueLocalStorage} from "@/shared/lib";
import {logoutActionSlice} from "@/shared/lib/store/reducers/authSlice";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://musicfun.it-incubator.app/api/1.0";

const rawBaseQuery = fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
        headers.set('accept', 'application/json');
        headers.set('api-key', process.env.NEXT_PUBLIC_API_KEY || '');
        const token = getValueLocalStorage('accessToken');
        if (token && typeof token === 'string') {
            const cleanToken = token.replace(/^"|"$/g, '');
            headers.set('authorization', `Bearer ${cleanToken}`);
        }
        return headers;
    }
})

export const baseQueryWithAuth = async (args: string | FetchArgs,           // ← тип аргументов запроса
                                        api: BaseQueryApi,                  // ← тип из RTK Query
                                        extraOptions: Record<string, unknown>) => {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error?.status === 401) {
        api.dispatch(logoutActionSlice())

        // if (typeof window !== 'undefined') {
        //     window.location.href = '/login'; // ← работает только в браузере
        // }
    }

    return result;
};
