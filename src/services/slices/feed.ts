import {
  createSlice,
  createAsyncThunk,
  createSelector
} from '@reduxjs/toolkit';
import {
  getFeedsApi,
  getOrderByNumberApi,
  orderBurgerApi,
  getOrdersApi
} from '@api';
import { TOrder } from '@utils-types';

type TFeedState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  isLoading: boolean;
  error: string | null;
  currentOrder: TOrder | null;
  orderModalData: TOrder | null;
};

const initialState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: null,
  currentOrder: null,
  orderModalData: null
};

export const createOrderThunk = createAsyncThunk(
  'feed/createOrder',
  async (ingredientsIds: string[], { rejectWithValue }) => {
    try {
      const res = await orderBurgerApi(ingredientsIds);
      return res.order;
    } catch (e: any) {
      return rejectWithValue(e.message || 'Ошибка оформления заказа');
    }
  }
);

export const getFeedThunk = createAsyncThunk(
  'feed/getFeed',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getFeedsApi();
      return res;
    } catch (e: any) {
      return rejectWithValue(e.message || 'Ошибка загрузки ленты заказов');
    }
  }
);

export const getMyOrdersThunk = createAsyncThunk(
  'feed/getMyOrders',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getOrdersApi();
      return res;
    } catch (e: any) {
      return rejectWithValue(
        e.message || 'Ошибка загрузки заказов пользователя'
      );
    }
  }
);

export const getOrderByNumberThunk = createAsyncThunk(
  'feed/getOrderByNumber',
  async (number: number, { rejectWithValue }) => {
    try {
      const res = await getOrderByNumberApi(number);
      return res.orders[0];
    } catch (e: any) {
      return rejectWithValue(e.message || 'Ошибка загрузки заказа');
    }
  }
);

export const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    clearCurrentOrder(state) {
      state.currentOrder = null;
    },
    clearOrderModal(state) {
      state.orderModalData = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrderThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createOrderThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orderModalData = action.payload;
      })
      .addCase(createOrderThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getFeedThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getFeedThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(getFeedThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getMyOrdersThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMyOrdersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload;
      })
      .addCase(getMyOrdersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getOrderByNumberThunk.pending, (state) => {
        state.isLoading = true;
        state.currentOrder = null;
      })
      .addCase(getOrderByNumberThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentOrder = action.payload;
      })
      .addCase(getOrderByNumberThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.currentOrder = null;
      });
  }
});

export const { clearCurrentOrder, clearOrderModal } = feedSlice.actions;

export const selectFeedOrders = (state: any) => state.feed.orders;
export const selectFeedTotals = createSelector(
  [(state: any) => state.feed.total, (state: any) => state.feed.totalToday],
  (total, totalToday) => ({ total, totalToday })
);
export const selectFeedLoading = (state: any) => state.feed.isLoading;
export const selectCurrentOrder = (state: any) => state.feed.currentOrder;
export const selectOrderModalData = (state: any) => state.feed.orderModalData;

export default feedSlice.reducer;
