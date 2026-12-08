class InventoryPage {
    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator('.title');
        this.productItems = page.locator('.inventory_item');
        this.productName = page.locator('.inventory_item_name');
        this.productImage = page.locator('.inventory_item_img img');
        this.sortDropdown = page.locator('.product_sort_container');
        this.productPrices = page.locator('.inventory_item_price');
    }   

        async sortProducts(optionValue) {
        await this.sortDropdown.selectOption(optionValue);
    }

    async clickProductByName(productName){
        await this.page.locator('.inventory_item_name', {hastext: productName}).click
    }
}

export { InventoryPage };