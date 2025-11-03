import ingredientsReducer, { getIngredientsThunk } from './ingredients';
import { TIngredient } from '@utils-types';

const mockIngredients: TIngredient[] = [
  {
    _id: '643d69a5c3f7b9001cfa093c',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 1255,
    image: 'https://code.s3.yandex.net/react/code/bun-02.png',
    image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
  },
  {
    _id: '643d69a5c3f7b9001cfa0941',
    name: 'Биокотлета из марсианской Магнолии',
    type: 'main',
    proteins: 420,
    fat: 142,
    carbohydrates: 242,
    calories: 4242,
    price: 424,
    image: 'https://code.s3.yandex.net/react/code/meat-01.png',
    image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
  },
];

describe('ingredients reducer', () => {
  const initialState = {
    ingredients: [],
    isLoading: false,
    error: null,
  };

  describe('getIngredientsThunk', () => {
    it('должен устанавливать isLoading в true при pending', () => {
      const action = { type: getIngredientsThunk.pending.type };
      const state = ingredientsReducer(initialState, action);
      
      expect(state.isLoading).toBe(true);
      expect(state.error).toBe(null);
    });

    it('должен записывать данные и устанавливать isLoading в false при fulfilled', () => {
      const action = {
        type: getIngredientsThunk.fulfilled.type,
        payload: mockIngredients,
      };
      const state = ingredientsReducer(initialState, action);
      
      expect(state.isLoading).toBe(false);
      expect(state.ingredients).toEqual(mockIngredients);
      expect(state.error).toBe(null);
    });

    it('должен записывать ошибку и устанавливать isLoading в false при rejected', () => {
      const errorMessage = 'Ошибка загрузки ингредиентов';
      const action = {
        type: getIngredientsThunk.rejected.type,
        error: { message: errorMessage },
      };
      const state = ingredientsReducer(initialState, action);
      
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe(errorMessage);
      expect(state.ingredients).toEqual([]);
    });
  });
});

