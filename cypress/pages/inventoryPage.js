class InventoryPage {
  getTitle() {
    return cy.get('.title');
  }

  getProductItems() {
    return cy.get('.inventory_item');
  }

  getAddToCartButtons() {
    return cy.get('[data-test^="add-to-cart"]');
  }
}

export default InventoryPage;
