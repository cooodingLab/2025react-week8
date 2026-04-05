import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    carts: [],
    total: 0,
    final_total: 0,
  },
  reducers: {
    updateCart(state, action) {
      state.carts = action.payload.carts;
      state.total = action.payload.total;
      state.final_total = action.payload.final_total;
    },
  },
});

export const createAsyncGetCart = createAsyncThunk(
  "cart/createAsyncGetCart",
  async (_, { dispatch }) => {
    try {
      const response = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      // setCart(response.data.data);
      dispatch(updateCart(response.data.data));
    } catch (error) {
      alert("失敗");
    }
  },
);

export const createAsyncAddCart = createAsyncThunk(
  "cart/createAsyncAddCart",
  async ({ id, qty = 1 }, { dispatch }) => {
    try {
      // 組合 API 需要的資料格式
      const data = {
        product_id: id,
        qty,
      };
      // 發送 POST 請求將商品加入購物車
      const response = await axios.post(`${API_BASE}/api/${API_PATH}/cart`, {
        data,
      });
      alert("已加入購物車");
      dispatch(createAsyncGetCart(response.data.data));
    } catch (error) {
      alert("失敗");
    }
  },
);

export const createAsyncDelCart = createAsyncThunk(
  "cart/createAsyncDelCart",
  async (id, { dispatch }) => {
    try {
      const response = await axios.delete(
        `${API_BASE}/api/${API_PATH}/cart/${id}`,
      );
      alert("已從購物車移除");
      dispatch(createAsyncGetCart(response.data.data));
    } catch (error) {
      alert("失敗");
    }
  },
);

export const { updateCart } = cartSlice.actions;

export default cartSlice.reducer;
