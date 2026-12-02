import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage/LoginPage';
import {InventoryPage} from '../../pages/InventoryPage/InventoryPage';

test('TC_017: Verify product images load and match titles', async({page}) => {

  test.fail(true, 'Known Bug: BUG_003 - Incorrect product images');

  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('problem_user', 'secret_sauce');

  await expect(inventoryPage.pageTitle).toHaveText('Products');

  const imageCount = await inventoryPage.productImage.count();

  expect(imageCount).toBe(6);

  const imageSource = [];

  for(let i = 0; i<imageCount; i++){
    const image = inventoryPage.productImage.nth(i)
    await expect(image).toBeVisible();

    const imagesrc = await image.getAttribute('src');
    imageSource.push(imagesrc);
  }

  const uniqueImage = new Set(imageSource);
  expect(uniqueImage.size).toBe(imageCount);
});

test('TC_018: Verify sorting dropdown opens and displays options', async({page})=>{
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
})