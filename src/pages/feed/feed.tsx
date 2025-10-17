import { FC, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from '@store';
import { FeedUI } from '@ui-pages';
import { Preloader } from '@ui';
import {
  getFeedThunk,
  selectFeedOrders,
  selectFeedLoading
} from '@slices/feed';

export const Feed: FC = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectFeedOrders);
  const isLoading = useSelector(selectFeedLoading);

  useEffect(() => {
    dispatch(getFeedThunk());
  }, [dispatch]);

  const handleGetFeeds = useCallback(() => {
    dispatch(getFeedThunk());
  }, [dispatch]);

  if (isLoading && !orders.length) {
    return <Preloader />;
  }

  return (
    <>
      <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />
      {isLoading && orders.length > 0 && <Preloader />}
    </>
  );
};
