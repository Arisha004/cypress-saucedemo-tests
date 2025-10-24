import InventoryPage from '../pages/inventoryPage';

const inventoryPage = new InventoryPage();

describe('Product Page Tests', () => {
  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
  });

  it('should display all products', () => {
    inventoryPage.getProductItems().should('have.length.greaterThan', 0);
  });

  it('should add a product to cart', () => {
    inventoryPage.getAddToCartButtons().first().click();
  });

  // ✅ New Test Case — verifies the cart badge updates
  it('should verify the cart badge updates after adding product', () => {
    inventoryPage.getAddToCartButtons().first().click();
    cy.get('.shopping_cart_badge').should('contain', '1');
  });
});
