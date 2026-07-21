import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async (queryParams = {}, thunkAPI) => {
  try {
    const { category, brand, rating, skinType, minPrice, maxPrice, sort, search, page } = queryParams;
    const response = await axios.get("/api/products", {
      params: { category, brand, rating, skinType, minPrice, maxPrice, sort, search, page }
    });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

export const fetchProductDetails = createAsyncThunk("products/fetchDetails", async (id, thunkAPI) => {
  try {
    const response = await axios.get(`/api/products/${id}`);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    product: null,
    page: 1,
    pages: 1,
    total: 0,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchProductDetails.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProductDetails.fulfilled, (state, action) => { state.loading = false; state.product = action.payload; })
      .addCase(fetchProductDetails.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  }
});

export default productSlice.reducer;
