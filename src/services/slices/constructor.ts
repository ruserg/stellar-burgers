import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { TConstructorIngredient, TIngredient } from '@utils-types';

export interface ConstructorState {
  burger: {
    bun: TIngredient | null;
    ingredients: TConstructorIngredient[];
  };
  isLoading: boolean;
  error: string | undefined;
}

const savedState = localStorage.getItem('burgerConstructor');
export const initialState: ConstructorState = savedState
  ? JSON.parse(savedState)
  : {
      burger: {
        bun: null,
        ingredients: []
      },
      isLoading: false,
      error: undefined
    };

export const constructorSlice = createSlice({
  name: 'constructor',
  initialState,
  reducers: {
    addIngredient: {
      reducer: (state, action: PayloadAction<TConstructorIngredient>) => {
        if (action.payload.type === 'bun') {
          state.burger.bun = action.payload;
        } else {
          state.burger.ingredients.push(action.payload);
        }
        localStorage.setItem('burgerConstructor', JSON.stringify(state));
      },
      prepare: (ingredient: TIngredient) => ({
        payload: { ...ingredient, id: nanoid() }
      })
    },
    swapIngredient: (
      state,
      action: PayloadAction<{ first: number; second: number }>
    ) => {
      const tmp = state.burger.ingredients[action.payload.first];
      state.burger.ingredients[action.payload.first] =
        state.burger.ingredients[action.payload.second];
      state.burger.ingredients[action.payload.second] = tmp;
      localStorage.setItem('burgerConstructor', JSON.stringify(state));
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.burger.ingredients = state.burger.ingredients.filter(
        (ing) => ing.id !== action.payload
      );
      localStorage.setItem('burgerConstructor', JSON.stringify(state));
    },
    clearBurger(state) {
      state.burger = { bun: null, ingredients: [] };
      localStorage.removeItem('burgerConstructor');
    }
  },
  selectors: {
    selectBurgerConstructor: (state) => state.burger
  }
});

export const { selectBurgerConstructor } = constructorSlice.selectors;
export const { addIngredient, removeIngredient, clearBurger, swapIngredient } =
  constructorSlice.actions;
export const constructorReducer = constructorSlice.reducer;
