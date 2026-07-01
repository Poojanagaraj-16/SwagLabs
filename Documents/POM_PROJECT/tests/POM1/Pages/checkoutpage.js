class CheckoutPage {

    constructor(page) {
        this.page = page;

        this.cartItem = page.locator(".cart_item");
        this.cartItemName = page.locator(".inventory_item_name");
        this.checkoutBtn = page.locator("#checkout");
        this.continueShoppingBtn = page.locator("#continue-shopping");
        this.removeBtn = page.locator("button.cart_button");

        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continueBtn = page.locator("#continue");
        this.cancelBtn = page.locator("#cancel");
        this.errorMessage = page.locator("[data-test='error']");

        this.summaryInfo = page.locator(".summary_info");
        this.itemTotal = page.locator(".summary_subtotal_label");
        this.tax = page.locator(".summary_tax_label");
        this.total = page.locator(".summary_total_label");
        this.finishBtn = page.locator("#finish");

        this.completeHeader = page.locator(".complete-header");
        this.completeText = page.locator(".complete-text");
        this.backHomeBtn = page.locator("#back-to-products");
        this.ponyExpressImg = page.locator(".pony_express");
    }

    async open() {
        await this.page.goto("https://www.saucedemo.com/cart.html");
    }

    async getCartItemCount() {
        return await this.cartItem.count();
    }

    async isItemInCart(itemName) {
        return await this.cartItemName.filter({ hasText: itemName }).isVisible();
    }

    async removeItemFromCart(itemName) {
        const item = this.cartItemName.filter({ hasText: itemName });
        await item.locator("..").locator("..").locator("button.cart_button").click();
    }

    async checkout() {
        await this.checkoutBtn.click();
    }

    async fillCheckoutInfo(firstName, lastName, postalCode) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    async continueCheckout() {
        await this.continueBtn.click();
    }

    async finishCheckout() {
        await this.finishBtn.click();
    }

    async backHome() {
        await this.backHomeBtn.click();
    }

    async getItemTotal() {
        return await this.itemTotal.textContent();
    }

    async getTotal() {
        return await this.total.textContent();
    }

    async getCompleteHeader() {
        return await this.completeHeader.textContent();
    }

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }

}

module.exports = CheckoutPage;
