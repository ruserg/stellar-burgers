import { FC, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from '@store';
import { Preloader } from '@ui';
import { OrderInfoUI } from '../ui/order-info';
import { TIngredient } from '@utils-types';
import {
  getOrderByNumberThunk,
  selectCurrentOrder,
  selectFeedLoading
} from '@slices/feed';
import { selectIngredients } from '@slices/ingredients';

export const OrderInfo: FC = () => {
  const { number } = useParams<{ number: string }>();
  const dispatch = useDispatch();
  const orderData = useSelector(selectCurrentOrder);
  const isFeedLoading = useSelector(selectFeedLoading);
  const ingredients = useSelector(selectIngredients);

  useEffect(() => {
    if (number) {
      dispatch(getOrderByNumberThunk(Number(number)));
    }
  }, [dispatch, number]);

  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: Record<string, TIngredient & { count: number }>, id: string) => {
        const ingredient = ingredients.find((ing) => ing._id === id);
        if (ingredient) {
          if (!acc[id]) {
            acc[id] = { ...ingredient, count: 1 };
          } else {
            acc[id].count++;
          }
        }
        return acc;
      },
      {} as Record<string, TIngredient & { count: number }>
    );

    const total = Object.values<TIngredient & { count: number }>(
      ingredientsInfo
    ).reduce((acc: number, item) => acc + item.price * item.count, 0);

    return {
      ...orderData,
      number: orderData.number,
      status: orderData.status,
      ingredientsInfo,
      date,
      total
    };
  }, [orderData, ingredients]);

  if (isFeedLoading || !orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} />;
};
