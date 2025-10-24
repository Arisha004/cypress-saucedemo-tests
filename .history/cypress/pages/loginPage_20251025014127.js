class LoginPage {
  visit() {
    cy.visit('https://example.com/login'); // Change this to your actual site
  }

  enterUsername(username) {
    cy.get('#username').type(username);
  }

  enterPassword(password) {
    cy.get('#password').type(password);
  }

  clickLogin() {
    cy.get('#loginButton').click();
  }
}

export default LoginPage;
