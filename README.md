
#  Cypress Automation Project – SauceDemo

This project automates end-to-end UI testing for the [SauceDemo](https://www.saucedemo.com/) website using **Cypress**.  
It follows the **Page Object Model (POM)** design pattern and includes reusable **custom commands** for test maintainability.

---

##  Project Overview

The goal of this project is to automate key workflows on the SauceDemo web application such as:
- Login functionality (valid and invalid)
- Product listing validation
- Adding products to the shopping cart

---

## Learning Objectives

Through this project, you will learn:
- Cypress framework basics  
- Implementing the Page Object Model (POM) structure  
- Using reusable test steps via **Custom Commands**  
- Writing maintainable automated UI tests  

---

##  Project Setup

### Install Dependencies
```bash
npm install
````

###  Open Cypress Test Runner

```bash
npm run cypress:open
```

###  Run All Tests in Headless Mode

```bash
npm run cypress:run
```

---

##  Project Structure

```
cypress-ass/
│
├── cypress/
│   ├── e2e/
│   │   ├── login.spec.js
│   │   └── products.spec.js
│   │
│   ├── pages/
│   │   ├── loginPage.js
│   │   └── inventoryPage.js
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js
└── package.json
```

---

##  Page Object Model (POM)

### **Login Page (`loginPage.js`)**

Encapsulates all elements and actions related to the login screen.

```js
class LoginPage {
  visit() {
    cy.visit('https://www.saucedemo.com/');
  }

  enterUsername(username) {
    cy.get('#user-name').type(username);
  }

  enterPassword(password) {
    cy.get('#password').type(password);
  }

  clickLogin() {
    cy.get('#login-button').click();
  }
}

export default LoginPage;
```

---

### **Inventory Page (`inventoryPage.js`)**

Encapsulates elements and actions related to the product inventory.

```js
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
```

---

##  Custom Commands

Defined in `cypress/support/commands.js` to simplify repetitive steps:

```js
import LoginPage from '../pages/loginPage';
const loginPage = new LoginPage();

Cypress.Commands.add('login', (username, password) => {
  loginPage.visit();
  loginPage.enterUsername(username);
  loginPage.enterPassword(password);
  loginPage.clickLogin();
});
```

This command is used in multiple specs to log in before each test, e.g.:

```js
beforeEach(() => {
  cy.login('standard_user', 'secret_sauce');
});
```

---

##  Test Cases

### **Login Tests (`login.spec.js`)**

* ✅ Successful login redirects to inventory page
* ❌ Invalid credentials show an error message

### **Product Tests (`products.spec.js`)**

* ✅ Verify product list is visible
* ✅ Add item to cart
* ✅ Check cart badge updates after adding a product

---

##  Tools & Technologies

* **Cypress** 15.5.0
* **JavaScript (ES6)**
* **Page Object Model (POM)** Architecture

---

## Made by

**Arisha Mumtaz**
