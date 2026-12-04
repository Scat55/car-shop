import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cars: [],
};

export const catalogSlice = createSlice({
  name: 'catalog',
  initialState: initialState,
  selectors: {},
  reducers: {},
});
