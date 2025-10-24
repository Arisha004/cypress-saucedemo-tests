import LoginPage from '../pages/loginPage';

const loginPage = new LoginPage();

describe('SauceDemo Login Tests', () => {
  
  it('should show error for invalid credentials', () => {
    loginPage.visit();
    loginPage.login('wrong_user', 'wrong_pass');
    loginPage.getErrorMessage().should('be.visible');
  });

  it('should login successfully with valid credentials', () => {
    cy.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
  });
});
