import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, thunkAPI) => {
  try {
    const response = await axios.get("/api/shop/cart");
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

export const addToCart = createAsyncThunk("cart/addToCart", async ({ productId, quantity }, thunkAPI) => {
  try {
    const response = await axios.post("/api/shop/cart", { productId, quantity });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

export const removeFromCart = createAsyncThunk("cart/removeFromCart", async (productId, thunkAPI) => {
  try {
    const response = await axios.delete(`/api/shop/cart/${productId}`);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

// Wishlist Thunks
export const fetchWishlist = createAsyncThunk("wishlist/fetchWishlist", async (_, thunkAPI) => {
  try {
    const response = await axios.get("/api/shop/wishlist");
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

export const toggleWishlist = createAsyncThunk("wishlist/toggleWishlist", async (productId, thunkAPI) => {
  try {
    const response = await axios.post("/api/shop/wishlist", { productId });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: { items: [] },
    wishlist: { products: [] },
    loading: false,
    error: null
  },
  reducers: {
    clearCart: (state) => {
      state.cart = { items: [] };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => { state.cart = action.payload; })
      .addCase(addToCart.fulfilled, (state, action) => { state.cart = action.payload; })
      .addCase(removeFromCart.fulfilled, (state, action) => { state.cart = action.payload; })
      .addCase(fetchWishlist.fulfilled, (state, action) => { state.wishlist = action.payload; })
      .addCase(toggleWishlist.fulfilled, (state, action) => { state.wishlist = action.payload; });
  }
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;
