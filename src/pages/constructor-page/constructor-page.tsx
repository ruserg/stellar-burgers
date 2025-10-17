import { FC, useEffect } from 'react';
import { useDispatch, useSelector } from '@store';
import { Preloader } from '@ui';
import { BurgerIngredients, BurgerConstructor } from '@components';
import { getIngredientsThunk, selectIngredients } from '@slices/ingredients';
import { RootState } from '@store';
import styles from './constructor-page.module.css';

export const ConstructorPage: FC = () => {
  const dispatch = useDispatch();
  const ingredients = useSelector(selectIngredients);
  const isIngredientsLoading = useSelector(
    (state: RootState) => state.ingredients.isLoading
  );

  useEffect(() => {
    if (!ingredients.length) {
      dispatch(getIngredientsThunk());
    }
  }, [dispatch, ingredients.length]);

  if (isIngredientsLoading || !ingredients.length) {
    return <Preloader />;
  }

  return (
    <main className={styles.containerMain}>
      <h1
        className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}
      >
        Соберите бургер
      </h1>
      <div className={`${styles.main} pl-5 pr-5`}>
        <BurgerIngredients />
        <BurgerConstructor />
      </div>
    </main>
  );
};
