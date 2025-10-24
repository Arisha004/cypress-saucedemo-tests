import LoginPage from '../pages/loginPage';

const loginPage = new LoginPage();

describe('SauceDemo Login Tests', () => {
  it('should login successfully', () => {
    loginPage.visit();
    loginPage.enterUsername('standard_user');
    loginPage.enterPassword('secret_sauce');
    loginPage.clickLogin();

    cy.url().should('include', '/inventory.html'); // Verify login success
  });

  it('should show error for invalid credentials', () => {
    loginPage.visit();
    loginPage.enterUsername('wrong_user');
    loginPage.enterPassword('wrong_pass');
    loginPage.clickLogin();

    cy.get('[data-test="error"]').should('be.visible');
  });
});
