const { test, expect } = require('@playwright/test');

test('SauceDemo login, add to cart, verify product', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');


  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.keyboard.press('Enter');

  await page.waitForURL('https://www.saucedemo.com/inventory.html');
  console.log("Login success!");

  await page.waitForTimeout(2000); 

  const itemCard = page.locator('.inventory_item').first();

  const productName = await itemCard.locator('.inventory_item_name').textContent();
  const productDesc = await itemCard.locator('.inventory_item_desc').textContent();
  const productPrice = await itemCard.locator('.inventory_item_price').textContent();


  await itemCard.locator('button[data-test^="add-to-cart"]').click();
  console.log("Added product:", productName.trim());


  await page.waitForTimeout(2000); 

  await page.click('[data-test="shopping-cart-link"]');
  await page.waitForURL('https://www.saucedemo.com/cart.html');


  await page.waitForTimeout(2000); 

  const cartName = await page.locator('[data-test="inventory-item-name"]').textContent();
  const cartDesc = await page.locator('[data-test="inventory-item-desc"]').textContent();
  const cartPrice = await page.locator('[data-test="inventory-item-price"]').textContent();

  console.log("Cart Product:", cartName.trim());

  expect(cartName.trim()).toBe(productName.trim());
  expect(cartDesc.trim()).toBe(productDesc.trim());
  expect(cartPrice.trim()).toBe(productPrice.trim());

  console.log("Product verified successfully!");

  await page.waitForTimeout(3000); 
  await page.click('#react-burger-menu-btn');


await page.waitForTimeout(1000);


await page.click('#logout_sidebar_link');
await page.waitForTimeout(1000);


await page.waitForURL('https://www.saucedemo.com/');
await page.waitForTimeout(1000);

console.log("Logged out successfully!");
});
