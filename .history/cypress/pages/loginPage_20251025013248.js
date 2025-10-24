class LoginPage {
  visit() {
    cy.visit('https://www.saucedemo.com/');
  }

  getUsernameField() {
    return cy.get('[data-test="username"]');
  }

  getPasswordField() {
    return cy.get('[data-test="password"]');
  }

  getLoginButton() {
    return cy.get('[data-test="login-button"]');
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]');
  }

  login(username, password) {
    this.getUsernameField().type(username);
    this.getPasswordField().type(password);
    this.getLoginButton().click();
  }
}

export default LoginPage;
