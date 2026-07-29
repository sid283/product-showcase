import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product, SortOrder } from "~/types/product";

interface ProductsState {
  items: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  filters: {
    category: string;
    minRating: number;
    sortOrder: SortOrder;
  };
  visibleCount: number;
}

const initialState: ProductsState = {
  items: [],
  categories: [],
  loading: false,
  error: null,
  filters: {
    category: "all",
    minRating: 0,
    sortOrder: "none",
  },
  visibleCount: 8,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.items = action.payload;
    },
    setCategories(state, action: PayloadAction<string[]>) {
      state.categories = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.filters.category = action.payload;
    },
    setMinRating(state, action: PayloadAction<number>) {
      state.filters.minRating = action.payload;
    },
    setSortOrder(state, action: PayloadAction<SortOrder>) {
      state.filters.sortOrder = action.payload;
    },
    setVisibleCount(state, action: PayloadAction<number>) {
      state.visibleCount = action.payload;
    },
  },
});

export const {
  setProducts,
  setCategories,
  setLoading,
  setError,
  setCategory,
  setMinRating,
  setSortOrder,
  setVisibleCount,
} = productsSlice.actions;

export default productsSlice.reducer;
