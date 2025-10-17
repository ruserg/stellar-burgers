import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from '@store';
import { selectIngredients } from '@slices/ingredients';
import { getIngredientsThunk } from '@slices/ingredients';
import { Preloader } from '@ui';
import { IngredientDetailsUI } from '@ui';
import { useEffect } from 'react';

export const IngredientDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const ingredients = useSelector(selectIngredients);

  useEffect(() => {
    if (!ingredients.length) {
      dispatch(getIngredientsThunk());
    }
  }, [dispatch, ingredients.length]);

  const ingredient = ingredients.find((item) => item._id === id);

  if (!ingredient) {
    return <Preloader />;
  }

  return <IngredientDetailsUI ingredientData={ingredient} />;
};
