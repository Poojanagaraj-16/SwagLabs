const { test } = require('../fixtures');
const { expect } = require('@playwright/test');

const data = require('../testdata/user.json');

test.describe('SauceDemo Login Tests', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigate();
    });

    test('Login with standard_user', async ({ loginPage, inventoryPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.verifyLogin();
        await expect(page).toHaveURL(data.inventory.url);
        await expect(inventoryPage.title).toHaveText(data.inventory.title);
        expect(await inventoryPage.getProductCount()).toBe(data.inventory.expectedProductCount);
    });

    test('Login with locked_out_user shows error', async ({ loginPage }) => {
        await loginPage.login(data.lockedOutUser.username, data.lockedOutUser.password);
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('locked out');
    });

    test('Login with problem_user', async ({ loginPage, inventoryPage, page }) => {
        await loginPage.login(data.problemUser.username, data.problemUser.password);
        await inventoryPage.verifyLogin();
        await expect(page).toHaveURL(data.inventory.url);
        await expect(inventoryPage.title).toHaveText(data.inventory.title);
        expect(await inventoryPage.getProductCount()).toBe(data.inventory.expectedProductCount);
    });

    test('Login with performance_glitch_user', async ({ loginPage, inventoryPage, page }) => {
        await loginPage.login(data.performanceGlitchUser.username, data.performanceGlitchUser.password);
        await inventoryPage.verifyLogin();
        await expect(page).toHaveURL(data.inventory.url);
        await expect(inventoryPage.title).toHaveText(data.inventory.title);
        expect(await inventoryPage.getProductCount()).toBe(data.inventory.expectedProductCount);
    });

    test('Login with error_user', async ({ loginPage, inventoryPage, page }) => {
        await loginPage.login(data.errorUser.username, data.errorUser.password);
        await inventoryPage.verifyLogin();
        await expect(page).toHaveURL(data.inventory.url);
        await expect(inventoryPage.title).toHaveText(data.inventory.title);
        expect(await inventoryPage.getProductCount()).toBe(data.inventory.expectedProductCount);
    });

    test('Login with visual_user', async ({ loginPage, inventoryPage, page }) => {
        await loginPage.login(data.visualUser.username, data.visualUser.password);
        await inventoryPage.verifyLogin();
        await expect(page).toHaveURL(data.inventory.url);
        await expect(inventoryPage.title).toHaveText(data.inventory.title);
        expect(await inventoryPage.getProductCount()).toBe(data.inventory.expectedProductCount);
    });

    test('Inventory page elements are visible', async ({ loginPage, inventoryPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.verifyPageLoaded();
        await expect(inventoryPage.appLogo).toBeVisible();
        await expect(inventoryPage.sortDropdown).toBeVisible();
        await expect(inventoryPage.inventoryItems.first()).toBeVisible();
        await expect(inventoryPage.cart).toBeVisible();
    });

    test('Add item to cart updates badge', async ({ loginPage, inventoryPage }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.addItemToCart(data.products.backpack);
        expect(await inventoryPage.getCartCount()).toBe('1');
    });

    test('Sort products by price low to high', async ({ loginPage, inventoryPage }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.sortProducts(data.inventory.sortOptions.lohi);
        await expect(inventoryPage.sortDropdown).toHaveValue(data.inventory.sortOptions.lohi);
    });

    test('Logout returns to login page', async ({ loginPage, inventoryPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.verifyLogin();
        await inventoryPage.logout();
        await expect(page).toHaveURL(/saucedemo\.com\/$/);
    });

    test('Add item to cart and verify in cart page', async ({ loginPage, inventoryPage, checkoutPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.addItemToCart(data.products.backpack);
        await inventoryPage.addItemToCart(data.products.bikeLight);
        await inventoryPage.openCart();
        await expect(page).toHaveURL(data.checkout.url.cart);
        expect(await checkoutPage.getCartItemCount()).toBe(2);
        expect(await checkoutPage.isItemInCart(data.products.backpack)).toBeTruthy();
        expect(await checkoutPage.isItemInCart(data.products.bikeLight)).toBeTruthy();
    });

    test('Complete checkout flow', async ({ loginPage, inventoryPage, checkoutPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.addItemToCart(data.products.backpack);
        await inventoryPage.openCart();
        await checkoutPage.checkout();
        await expect(page).toHaveURL(data.checkout.url.stepOne);
        await checkoutPage.fillCheckoutInfo(
            data.checkout.customer.firstName,
            data.checkout.customer.lastName,
            data.checkout.customer.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(page).toHaveURL(data.checkout.url.stepTwo);
        await checkoutPage.finishCheckout();
        await expect(page).toHaveURL(data.checkout.url.complete);
        expect(await checkoutPage.getCompleteHeader()).toBe(data.checkout.expectedMessages.completeHeader);
        await checkoutPage.backHome();
        await expect(page).toHaveURL(data.inventory.url);
    });

    test('Checkout validation - First Name required', async ({ loginPage, inventoryPage, checkoutPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.addItemToCart(data.products.backpack);
        await inventoryPage.openCart();
        await checkoutPage.checkout();
        await checkoutPage.fillCheckoutInfo(
            data.checkout.errorCustomer.firstName,
            data.checkout.customer.lastName,
            data.checkout.customer.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(checkoutPage.errorMessage).toBeVisible();
        expect(await checkoutPage.getErrorMessage()).toBe(data.checkout.expectedMessages.firstNameRequired);
    });

    test('Checkout validation - Last Name required', async ({ loginPage, inventoryPage, checkoutPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.addItemToCart(data.products.backpack);
        await inventoryPage.openCart();
        await checkoutPage.checkout();
        await checkoutPage.fillCheckoutInfo(
            data.checkout.customer.firstName,
            data.checkout.errorCustomer.lastName,
            data.checkout.customer.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(checkoutPage.errorMessage).toBeVisible();
        expect(await checkoutPage.getErrorMessage()).toBe(data.checkout.expectedMessages.lastNameRequired);
    });

    test('Checkout validation - Postal Code required', async ({ loginPage, inventoryPage, checkoutPage, page }) => {
        await loginPage.login(data.standardUser.username, data.standardUser.password);
        await inventoryPage.addItemToCart(data.products.backpack);
        await inventoryPage.openCart();
        await checkoutPage.checkout();
        await checkoutPage.fillCheckoutInfo(
            data.checkout.customer.firstName,
            data.checkout.customer.lastName,
            data.checkout.errorCustomer.postalCode
        );
        await checkoutPage.continueCheckout();
        await expect(checkoutPage.errorMessage).toBeVisible();
        expect(await checkoutPage.getErrorMessage()).toBe(data.checkout.expectedMessages.postalCodeRequired);
    });

});