class InventoryPage{
    constructor(page){
        this.page = page;

        this.pageTitle = page.locator('.title');
        this.productItems = page.locator('.inventory_item');
        this.productName = page.locator('.inventory_item_name');
        this.productImage = page.locator('.inventory_item_img img');
        this.sortDropdown = page.locator('.product_sort_container');
        
    }
}

export {InventoryPage};