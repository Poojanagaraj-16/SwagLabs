class InventoryPage {

    constructor(page) {
        this.page = page;

        this.title = page.locator(".title");
        this.cart = page.locator(".shopping_cart_link");
        this.cartBadge = page.locator(".shopping_cart_badge");
        this.appLogo = page.locator(".app_logo");
        this.sortDropdown = page.locator(".product_sort_container");
        this.inventoryItems = page.locator(".inventory_item");
        this.inventoryItemName = page.locator(".inventory_item_name");
        this.inventoryItemPrice = page.locator(".inventory_item_price");
        this.addToCartButtons = page.locator("button.btn_inventory");
        this.burgerMenuBtn = page.locator("#react-burger-menu-btn");
        this.logoutLink = page.locator("#logout_sidebar_link");
    }

    async verifyLogin() {
        await this.title.waitFor();
    }

    async verifyPageLoaded() {
        await this.appLogo.waitFor();
        await this.title.waitFor();
        await this.sortDropdown.waitFor();
    }

    async openCart() {
        await this.cart.click();
    }

    async getCartCount() {
        return await this.cartBadge.textContent();
    }

    async addItemToCart(itemName) {
        const item = this.page.locator('.inventory_item', { hasText: itemName });
        await item.locator('button.btn_inventory').click();
    }

    async getProductCount() {
        return await this.inventoryItems.count();
    }

    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }

    async logout() {
        await this.burgerMenuBtn.click();
        await this.logoutLink.waitFor();
        await this.logoutLink.click();
    }

}

module.exports = InventoryPage;