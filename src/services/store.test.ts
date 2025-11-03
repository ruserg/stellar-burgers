import store from './store';
import { combineReducers } from '@reduxjs/toolkit';
import ingredientsReducer from './slices/ingredients';
import { constructorReducer } from './slices/constructor';
import userReducer from './slices/user';
import feedReducer from './slices/feed';

const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  burgerConstructor: constructorReducer,
  user: userReducer,
  feed: feedReducer
});

describe('rootReducer', () => {
  it('должен возвращать начальное состояние для неизвестного экшена', () => {
    const unknownAction = { type: 'UNKNOWN_ACTION' };
    const state = rootReducer(undefined, unknownAction);
    
    expect(state).toEqual({
      ingredients: {
        ingredients: [],
        isLoading: false,
        error: null,
      },
      burgerConstructor: {
        burger: {
          bun: null,
          ingredients: [],
        },
        isLoading: false,
        error: undefined,
      },
      user: {
        user: null,
        isAuthChecked: false,
        isLoading: false,
        error: null,
      },
      feed: {
        orders: [],
        total: 0,
        totalToday: 0,
        isLoading: false,
        error: null,
        currentOrder: null,
        orderModalData: null,
      },
    });
  });

  it('должен правильно инициализировать store', () => {
    const state = store.getState();
    
    expect(state).toHaveProperty('ingredients');
    expect(state).toHaveProperty('burgerConstructor');
    expect(state).toHaveProperty('user');
    expect(state).toHaveProperty('feed');
  });
});

