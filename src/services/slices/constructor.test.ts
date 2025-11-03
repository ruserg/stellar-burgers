import {
  constructorReducer,
  addIngredient,
  removeIngredient,
  swapIngredient,
  clearBurger,
} from './constructor';
import { TIngredient, TConstructorIngredient } from '@utils-types';

const mockBun: TIngredient = {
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
};

const mockMain: TIngredient = {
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
};

const mockSauce: TIngredient = {
  _id: '643d69a5c3f7b9001cfa0942',
  name: 'Соус Spicy-X',
  type: 'sauce',
  proteins: 30,
  fat: 20,
  carbohydrates: 40,
  calories: 30,
  price: 90,
  image: 'https://code.s3.yandex.net/react/code/sauce-02.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/sauce-02-mobile.png',
  image_large: 'https://code.s3.yandex.net/react/code/sauce-02-large.png',
};

const getInitialState = () => ({
  burger: {
    bun: null,
    ingredients: [],
  },
  isLoading: false,
  error: undefined,
});

describe('constructor reducer', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('addIngredient', () => {
    it('должен добавлять булку в конструктор', () => {
      const initialState = getInitialState();
      const action = addIngredient(mockBun);
      const state = constructorReducer(initialState, action);
      
      expect(state.burger.bun).toBeDefined();
      expect(state.burger.bun?._id).toBe(mockBun._id);
      expect(state.burger.bun?.name).toBe(mockBun.name);
      expect((state.burger.bun as TConstructorIngredient)?.id).toBeDefined();
    });

    it('должен заменять булку, если булка уже добавлена', () => {
      const initialState = getInitialState();
      const firstAction = addIngredient(mockBun);
      const firstState = constructorReducer(initialState, firstAction);
      
      const newBun: TIngredient = {
        ...mockBun,
        _id: '643d69a5c3f7b9001cfa093d',
        name: 'Флюоресцентная булка R2-D3',
      };
      
      const secondAction = addIngredient(newBun);
      const secondState = constructorReducer(firstState, secondAction);
      
      expect(secondState.burger.bun?._id).toBe(newBun._id);
      expect(secondState.burger.bun?.name).toBe(newBun.name);
    });

    it('должен добавлять начинку в массив ингредиентов', () => {
      const initialState = getInitialState();
      const action = addIngredient(mockMain);
      const state = constructorReducer(initialState, action);
      
      expect(state.burger.ingredients).toHaveLength(1);
      expect(state.burger.ingredients[0]._id).toBe(mockMain._id);
      expect(state.burger.ingredients[0].id).toBeDefined();
    });

    it('должен добавлять несколько начинок', () => {
      const initialState = getInitialState();
      const firstAction = addIngredient(mockMain);
      const firstState = constructorReducer(initialState, firstAction);
      
      const secondAction = addIngredient(mockSauce);
      const secondState = constructorReducer(firstState, secondAction);
      
      expect(secondState.burger.ingredients).toHaveLength(2);
      expect(secondState.burger.ingredients[0]._id).toBe(mockMain._id);
      expect(secondState.burger.ingredients[1]._id).toBe(mockSauce._id);
    });
  });

  describe('removeIngredient', () => {
    it('должен удалять ингредиент по id', () => {
      const initialState = getInitialState();
      const addMainAction = addIngredient(mockMain);
      const stateWithMain = constructorReducer(initialState, addMainAction);
      const mainId = stateWithMain.burger.ingredients[0].id;
      
      const addSauceAction = addIngredient(mockSauce);
      const stateWithBoth = constructorReducer(stateWithMain, addSauceAction);
      
      expect(stateWithBoth.burger.ingredients).toHaveLength(2);
      
      const removeAction = removeIngredient(mainId);
      const finalState = constructorReducer(stateWithBoth, removeAction);
      
      expect(finalState.burger.ingredients).toHaveLength(1);
      expect(finalState.burger.ingredients[0]._id).toBe(mockSauce._id);
    });

    it('не должен изменять состояние, если ингредиент с таким id не найден', () => {
      const initialState = getInitialState();
      const addAction = addIngredient(mockMain);
      const state = constructorReducer(initialState, addAction);
      
      const removeAction = removeIngredient('non-existent-id');
      const finalState = constructorReducer(state, removeAction);
      
      expect(finalState.burger.ingredients).toHaveLength(1);
    });
  });

  describe('swapIngredient', () => {
    it('должен менять местами два ингредиента', () => {
      const initialState = getInitialState();
      const addMainAction = addIngredient(mockMain);
      const stateWithMain = constructorReducer(initialState, addMainAction);
      
      const addSauceAction = addIngredient(mockSauce);
      const stateWithBoth = constructorReducer(stateWithMain, addSauceAction);
      
      const firstId = stateWithBoth.burger.ingredients[0]._id;
      const secondId = stateWithBoth.burger.ingredients[1]._id;
      
      const swapAction = swapIngredient({ first: 0, second: 1 });
      const swappedState = constructorReducer(stateWithBoth, swapAction);
      
      expect(swappedState.burger.ingredients[0]._id).toBe(secondId);
      expect(swappedState.burger.ingredients[1]._id).toBe(firstId);
    });
  });

  describe('clearBurger', () => {
    it('должен очищать конструктор', () => {
      const initialState = getInitialState();
      const addBunAction = addIngredient(mockBun);
      const stateWithBun = constructorReducer(initialState, addBunAction);
      
      const addMainAction = addIngredient(mockMain);
      const stateWithIngredients = constructorReducer(stateWithBun, addMainAction);
      
      expect(stateWithIngredients.burger.bun).not.toBeNull();
      expect(stateWithIngredients.burger.ingredients).toHaveLength(1);
      
      const clearAction = clearBurger();
      const clearedState = constructorReducer(stateWithIngredients, clearAction);
      
      expect(clearedState.burger.bun).toBeNull();
      expect(clearedState.burger.ingredients).toHaveLength(0);
    });
  });
});

