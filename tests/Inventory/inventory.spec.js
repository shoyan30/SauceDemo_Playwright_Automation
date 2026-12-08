import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage/InventoryPage';

test('TC_017: Verify product images load and match titles', async ({ page }) => {


  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');

  await expect(inventoryPage.pageTitle).toHaveText('Products');

  const imageCount = await inventoryPage.productImage.count();

  expect(imageCount).toBe(6);

  const imageSource = [];

  for (let i = 0; i < imageCount; i++) {
    const image = inventoryPage.productImage.nth(i)
    await expect(image).toBeVisible();

    const imagesrc = await image.getAttribute('src');
    imageSource.push(imagesrc);
  }

  const uniqueImage = new Set(imageSource);
  expect(uniqueImage.size).toBe(imageCount);
});

test('TC_018: Verify sorting dropdown opens and displays options', async ({ page }) => {
  const loginpage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page)

  await loginpage.goto();
  await loginpage.login('problem_user', 'secret_sauce');


  await expect(inventoryPage.sortDropdown).toBeVisible();
  await expect(inventoryPage.sortDropdown).toBeEnabled();

  await inventoryPage.sortDropdown.click();

  await expect(inventoryPage.sortDropdown.locator('option')).toHaveCount(4);

  await expect(inventoryPage.sortDropdown).toContainText('Name (A to Z)');
  await expect(inventoryPage.sortDropdown).toContainText('Name (Z to A)');
  await expect(inventoryPage.sortDropdown).toContainText('Price (low to high)');
  await expect(inventoryPage.sortDropdown).toContainText('Price (high to low)');
});

test('TC_019: Verify sorting by name (Z to A) works', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');

  await inventoryPage.sortProducts('za');

  await expect(async () => {
    const productName = await inventoryPage.productName.allTextContents();
    const sortedName = [...productName].sort().reverse();
    expect(productName).toEqual(sortedName);
  }).toPass({ timeout: 10000 });
});

test('TC_020: Verify sorting by Price (Low to High) works', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');

  await inventoryPage.sortProducts('lohi');

  await expect(async () => {
    const priceTexts = await inventoryPage.productPrices.allTextContents();
    const prices = priceTexts.map(price => {
      return parseFloat(price.replace('$', ''));
    });

    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  }).toPass({ timeout: 10000 });
});

test('TC_021: Verify navigation and product details matching', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');

  const expectedImages = {
    'Sauce Labs Backpack': 'backpack',
    'Sauce Labs Bike Light': 'bike-light',
    'Sauce Labs Bolt T-Shirt': 'bolt-shirt',
    'Sauce Labs Fleece Jacket': 'fleece-jacket',
    'Sauce Labs Onesie': 'onesie',
    'Test.allTheThings() T-Shirt (Red)': 'red-t-shirt'
  };

  const productCards = page.locator('.inventory_item');
  const totalProducts = await productCards.count();
  const inventoryURL = page.url();

  for (let i = 0; i < totalProducts; i++) {
    const productCard = productCards.nth(i);

    const productName = await productCard
      .locator('.inventory_item_name')
      .textContent();

    const productPrice = await productCard
      .locator('.inventory_item_price')
      .textContent();

    const inventoryImageSrc = await productCard
      .locator('.inventory_item_img img')
      .getAttribute('src');
    console.log(inventoryImageSrc);


    const titleHref = await productCard
      .locator('.inventory_item_name')
      .getAttribute('href');
    
    const imageHref = await productCard
      .locator('.inventory_item_img a')
      .getAttribute('href');

    expect.soft(imageHref).toBe(titleHref);

    await productCard.locator('.inventory_item_name').click();

    await expect.soft(page).toHaveURL(
      new URL(titleHref, inventoryURL).href
    );

    const detailTitle = page.locator('.inventory_details_name');
    await expect.soft(detailTitle).toHaveText(productName.trim());

    const detailPrice = page.locator('.inventory_details_price');
    await expect.soft(detailPrice).toHaveText(productPrice.trim());

    const detailImage = page.locator('.inventory_details_img');
    await expect.soft(detailImage).toBeVisible();
    const detailImageSrc = await detailImage.getAttribute('src');
    expect.soft(detailImageSrc).toBe(inventoryImageSrc);

    expect.soft(detailImageSrc).toMatch(
      new RegExp(expectedImages[productName.trim()], 'i')
    );
    await page.goBack();
    await expect(page).toHaveURL(inventoryURL);
  }
});
