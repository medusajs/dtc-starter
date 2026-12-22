import { type Page, type Locator } from "@playwright/test";
import type { ProductSize } from "../models/product.model";

export class ProductPage {
  readonly heading: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", { level: 1 });
    this.price = page.getByTestId("product-price");
    this.addToCartButton = page.getByTestId("add-product-button");
  }

  getSizeOption(size: ProductSize): Locator {
    return this.page.getByTestId("option-button").filter({ hasText: new RegExp(`^${size}$`) });
  }

  async selectSize(size: ProductSize): Promise<void> {
    await this.getSizeOption(size).click();
  }

  getPrice(): Promise<string> {
    return this.price.innerText();
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
