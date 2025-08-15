import HomePage from "../page-objects/home-page.js";
import data from "../test-data/credentials.json";
import { test, expect } from "@playwright/test";
import cartData from "../test-data/data.json";

test.describe("Verify whether user is able to add product to cart", () => {
  test("Add product Speaker to cart", async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.launchUrl(data.url);
    await expect(homePage.logo).toBeVisible();
    await homePage.clickOnProduct();
    await page.locator(`//a[contains(text(),"${cartData.product}")]`).click();
    await expect(homePage.cartButton).toBeVisible();
    await homePage.cartButton.click();
    await homePage.cartIcon.click();
    await expect(homePage.cartAddedProd).toBeVisible();
  });
});
