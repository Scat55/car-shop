import { baseApi } from '@/shared/api';

type SendOtpArgs = { phone: string };
type SendOtpResponse = unknown; // TODO: подставить реальный тип ответа бэкенда

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendOtp: builder.mutation<SendOtpResponse, SendOtpArgs>({
      query: ({ phone }) => ({
        url: 'auth/otp',
        method: 'POST',
        body: { phone },
      }),
    }),

    loginUser: builder.mutation({
      query: ({ code, phone }) => ({
        url: 'users/signin',
        method: 'POST',
        body: { code, phone },
      }),
    }),
  }),
});

export const { useSendOtpMutation, useLoginUserMutation } = authApi;
