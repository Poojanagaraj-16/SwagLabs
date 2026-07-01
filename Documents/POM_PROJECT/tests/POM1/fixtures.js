const { test: base } = require('@playwright/test');
const LoginPage = require('./Pages/login');
const InventoryPage = require('./Pages/inventorypage');
const CheckoutPage = require('./Pages/checkoutpage');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
    
  },
  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },
});

module.exports = { test };
