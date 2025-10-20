import { FC, useMemo } from 'react';
import { useDispatch, useSelector } from '@store';
import { BurgerConstructorUI } from '@ui';
import { selectBurgerConstructor } from '@slices/constructor';
import { selectUser } from '@slices/user';
import {
  createOrderThunk,
  selectOrderModalData,
  selectFeedLoading
} from '@slices/feed';
import { TConstructorIngredient } from '@utils-types';
import { useNavigate, useLocation } from 'react-router-dom';

export const BurgerConstructor: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { bun, ingredients } = useSelector(
    (state) => state.burgerConstructor.burger
  );

  const user = useSelector(selectUser);
  const orderRequest = useSelector(selectFeedLoading);
  const orderModalData = useSelector(selectOrderModalData);

  const price = useMemo(() => {
    const bunPrice = bun ? bun.price * 2 : 0;
    const ingredientsPrice = ingredients.reduce(
      (sum: number, item: TConstructorIngredient) => sum + item.price,
      0
    );
    return bunPrice + ingredientsPrice;
  }, [bun, ingredients]);

  const onOrderClick = () => {
    if (!bun || orderRequest) return;

    if (!user) {
      navigate('/login', { state: { from: location } });
      return;
    }

    const ingredientsIds = [bun._id, ...ingredients.map((i) => i._id), bun._id];
    dispatch(createOrderThunk(ingredientsIds));
  };

  const closeOrderModal = () => {
    dispatch({ type: 'feed/clearOrderModal' });
  };

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={{ bun, ingredients }}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};
