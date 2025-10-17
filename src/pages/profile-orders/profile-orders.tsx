import { useEffect } from 'react';
import { useDispatch, useSelector } from '@store';
import { ProfileOrdersUI } from '@ui-pages';
import { selectFeedOrders } from '@slices/feed';
import { getMyOrdersThunk } from '@slices/feed';
import { Preloader } from '@ui';

export const ProfileOrders = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectFeedOrders);
  const isLoading = useSelector((state) => state.feed.isLoading);

  useEffect(() => {
    dispatch(getMyOrdersThunk());
  }, [dispatch]);

  if (isLoading && !orders.length) return <Preloader />;

  return <ProfileOrdersUI orders={orders} />;
};
