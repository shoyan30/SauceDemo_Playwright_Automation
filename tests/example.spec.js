import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage/LoginPage';
import {InventoryPage} from '../pages/InventoryPage/InventoryPage';


test('TC_001: Login with valid standard_user credentials', async ({page}) =>{

  const loginpage = new LoginPage(page)

  await loginpage.goto();
  await loginpage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});


test('TC_002: Login fails with wrong password', async({page})=>{
  const loginPage = new LoginPage(page)

  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Username and password do not match')
});

test('TC_004: Login fails with empty username', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('', 'secret_sauce'); // খালি স্ট্রিং পাঠালাম

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Username is required');
});


// Product page Testing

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