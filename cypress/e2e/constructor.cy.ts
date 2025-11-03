/// <reference types="cypress" />

describe('Конструктор бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/ingredients', { fixture: 'ingredients.json' });
    cy.visit('/');
  });

  describe('Добавление ингредиентов', () => {
    it('должен добавлять булку в конструктор', () => {
      cy.contains('Краторная булка N-200i').should('exist');
      cy.contains('Краторная булка N-200i')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Краторная булка N-200i (верх)').should('exist');
      cy.contains('Краторная булка N-200i (низ)').should('exist');
    });

    it('должен добавлять начинку в конструктор', () => {
      cy.contains('Краторная булка N-200i')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Биокотлета из марсианской Магнолии')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Биокотлета из марсианской Магнолии').should('exist');
    });

    it('должен добавлять несколько ингредиентов', () => {
      cy.contains('Краторная булка N-200i')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Биокотлета из марсианской Магнолии')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Соус Spicy-X')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Биокотлета из марсианской Магнолии').should('exist');
      cy.contains('Соус Spicy-X').should('exist');
    });
  });

  describe('Модальные окна', () => {
    it('должен открывать модальное окно ингредиента при клике', () => {
      cy.contains('Краторная булка N-200i').click();
      
      cy.contains('Детали ингредиента').should('exist');
      cy.contains('Краторная булка N-200i').should('exist');
    });

    it('должен закрывать модальное окно по клику на крестик', () => {
      cy.contains('Биокотлета из марсианской Магнолии').click();
      
      cy.contains('Детали ингредиента').should('exist');
      
      cy.get('button[type="button"]').filter(':visible').last().click();
      
      cy.contains('Детали ингредиента').should('not.exist');
    });

    it('должен закрывать модальное окно по клику на оверлей', () => {
      cy.contains('Соус Spicy-X').click();
      
      cy.contains('Детали ингредиента').should('exist');
      
      cy.get('#modals').within(() => {
        cy.get('div').last().click({ force: true });
      });
      
      cy.contains('Детали ингредиента').should('not.exist');
    });

    it('должен отображать данные выбранного ингредиента', () => {
      const ingredientName = 'Биокотлета из марсианской Магнолии';
      
      cy.contains(ingredientName).click();
      
      cy.contains(ingredientName).should('exist');
      cy.contains('Калории, ккал').should('exist');
      cy.contains('Белки, г').should('exist');
      cy.contains('Жиры, г').should('exist');
      cy.contains('Углеводы, г').should('exist');
    });
  });

  describe('Создание заказа', () => {
    beforeEach(() => {
      cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' });
      cy.intercept('POST', '**/api/orders', { fixture: 'order.json' });
      
      cy.window().then((win) => {
        win.localStorage.setItem('refreshToken', 'fake-refresh-token');
      });
      cy.setCookie('accessToken', 'fake-access-token');
    });

    afterEach(() => {
      cy.clearCookies();
      cy.clearLocalStorage();
    });

    it('должен создавать заказ и показывать номер заказа', () => {
      cy.contains('Краторная булка N-200i')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Биокотлета из марсианской Магнолии')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Оформить заказ').click();
      
      cy.contains('12345', { timeout: 10000 }).should('exist');
      cy.contains('идентификатор заказа').should('exist');
    });

    it('должен закрывать модальное окно заказа и очищать конструктор', () => {
      cy.contains('Краторная булка N-200i')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Биокотлета из марсианской Магнолии')
        .parent()
        .parent()
        .find('button')
        .contains('Добавить')
        .click();
      
      cy.contains('Оформить заказ').click();
      
      cy.contains('12345', { timeout: 10000 }).should('exist');
      
      cy.get('button[type="button"]').filter(':visible').last().click();
      
      cy.contains('12345').should('not.exist');
      
      cy.contains('Выберите булки', { timeout: 5000 }).should('exist');
      
      cy.contains('Выберите начинку', { timeout: 5000 }).should('exist');
    });
  });
});

