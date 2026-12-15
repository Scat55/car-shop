import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type CatalogFilters = {
  brand: string[];
  color: string;
  transmission: string;
  priceFrom: number | null;
  priceTo: number | null;
};

export const emptyFilters: CatalogFilters = {
  brand: [],
  color: '',
  transmission: '',
  priceFrom: null,
  priceTo: null,
};

const initialState = { filters: emptyFilters, brands: [] as string[] };

function resetFilter<K extends keyof CatalogFilters>(filters: CatalogFilters, key: K) {
  filters[key] = emptyFilters[key];
}

export const catalogSlice = createSlice({
  name: 'catalog',
  initialState: initialState,
  selectors: {
    selectFilters: (state) => state.filters,
    selectBrands: (state) => state.brands,
  },
  reducers: {
    setBrands(state, action: PayloadAction<string[]>) {
      state.brands = action.payload;
    },
    setFilters(state, action: PayloadAction<CatalogFilters>) {
      state.filters = action.payload;
    },
    clearFilters(state) {
      state.filters = emptyFilters;
    },
    clearFilter(state, action: PayloadAction<keyof CatalogFilters>) {
      resetFilter(state.filters, action.payload);
    },
  },
});

export const { selectFilters, selectBrands } = catalogSlice.selectors
export const { setBrands, setFilters, clearFilters, clearFilter } = catalogSlice.actions;
