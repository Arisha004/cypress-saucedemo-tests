describe('SauceDemo - Login Test', () => {
  it('Visits the SauceDemo website', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.contains('Login').should('exist')
  })
})
