import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/shared/api';
import { userSlice } from '@/entities/user/';
import { catalogSlice } from '@/entities/catalog/model/catalog.slice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    [userSlice.name]: userSlice.reducer,
    [catalogSlice.name]: catalogSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
