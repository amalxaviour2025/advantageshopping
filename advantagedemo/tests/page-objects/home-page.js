class HomePage {
  constructor(page) {
    this.page = page;
    this.logo = page.locator('//span[contains(text(),"dvantage")]');
    this.product = page.locator('//span[contains(text(),"SPEAKERS")]');
    this.cartButton=page.locator('//button[contains(text(),"ADD TO CART")]');
    this.cartIcon=page.locator('//a[@id="shoppingCartLink"]');
    this.cartAddedProd=page.locator('//label[contains(text(),"BOSE SOUNDLINK BLUETOOTH SPEAKER III")]')
  }

  async launchUrl(url) {
    await this.page.goto(url);
  }

  async clickOnProduct() {
    await this.product.click();
  }
}

module.exports = HomePage;
