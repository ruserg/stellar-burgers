import {
  createSlice,
  createAsyncThunk,
  createSelector,
  PayloadAction
} from '@reduxjs/toolkit';
import {
  getFeedsApi,
  getOrderByNumberApi,
  orderBurgerApi,
  getOrdersApi
} from '@api';
import { TOrder } from '@utils-types';
import { RootState } from '../store';
import { clearBurger } from '@slices/constructor';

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

export const createOrderThunk = createAsyncThunk<
  TOrder,
  string[],
  { rejectValue: string }
>('feed/createOrder', async (ingredientsIds, { dispatch, rejectWithValue }) => {
  try {
    const res = await orderBurgerApi(ingredientsIds);

    dispatch(clearBurger());

    return res.order;
  } catch (e) {
    const error = e instanceof Error ? e.message : 'Ошибка оформления заказа';
    return rejectWithValue(error);
  }
});

export const getFeedThunk = createAsyncThunk<
  { orders: TOrder[]; total: number; totalToday: number },
  void,
  { rejectValue: string }
>('feed/getFeed', async (_, { rejectWithValue }) => {
  try {
    const res = await getFeedsApi();
    return res;
  } catch (e) {
    const error =
      e instanceof Error ? e.message : 'Ошибка загрузки ленты заказов';
    return rejectWithValue(error);
  }
});

export const getMyOrdersThunk = createAsyncThunk<
  TOrder[],
  void,
  { rejectValue: string }
>('feed/getMyOrders', async (_, { rejectWithValue }) => {
  try {
    const res = await getOrdersApi();
    return res;
  } catch (e) {
    const error =
      e instanceof Error ? e.message : 'Ошибка загрузки заказов пользователя';
    return rejectWithValue(error);
  }
});

export const getOrderByNumberThunk = createAsyncThunk<
  TOrder,
  number,
  { rejectValue: string }
>('feed/getOrderByNumber', async (number, { rejectWithValue }) => {
  try {
    const res = await getOrderByNumberApi(number);
    return res.orders[0];
  } catch (e) {
    const error = e instanceof Error ? e.message : 'Ошибка загрузки заказа';
    return rejectWithValue(error);
  }
});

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
      .addCase(
        createOrderThunk.fulfilled,
        (state, action: PayloadAction<TOrder>) => {
          state.isLoading = false;
          state.orderModalData = action.payload;
        }
      )
      .addCase(createOrderThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Ошибка оформления заказа';
      })

      .addCase(getFeedThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getFeedThunk.fulfilled,
        (
          state,
          action: PayloadAction<{
            orders: TOrder[];
            total: number;
            totalToday: number;
          }>
        ) => {
          state.isLoading = false;
          state.orders = action.payload.orders;
          state.total = action.payload.total;
          state.totalToday = action.payload.totalToday;
        }
      )
      .addCase(getFeedThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Ошибка загрузки ленты заказов';
      })

      .addCase(getMyOrdersThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getMyOrdersThunk.fulfilled,
        (state, action: PayloadAction<TOrder[]>) => {
          state.isLoading = false;
          state.orders = action.payload;
        }
      )
      .addCase(getMyOrdersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Ошибка загрузки заказов пользователя';
      })

      .addCase(getOrderByNumberThunk.pending, (state) => {
        state.isLoading = true;
        state.currentOrder = null;
      })
      .addCase(
        getOrderByNumberThunk.fulfilled,
        (state, action: PayloadAction<TOrder>) => {
          state.isLoading = false;
          state.currentOrder = action.payload;
        }
      )
      .addCase(getOrderByNumberThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Ошибка загрузки заказа';
        state.currentOrder = null;
      });
  }
});

export const { clearCurrentOrder, clearOrderModal } = feedSlice.actions;

export const selectFeedOrders = (state: RootState) => state.feed.orders;
export const selectFeedTotals = createSelector(
  [
    (state: RootState) => state.feed.total,
    (state: RootState) => state.feed.totalToday
  ],
  (total, totalToday) => ({ total, totalToday })
);
export const selectFeedLoading = (state: RootState) => state.feed.isLoading;
export const selectCurrentOrder = (state: RootState) => state.feed.currentOrder;
export const selectOrderModalData = (state: RootState) =>
  state.feed.orderModalData;

export default feedSlice.reducer;
