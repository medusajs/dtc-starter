import { type Page, type Locator } from "@playwright/test";

export class StorePage {
  readonly searchInput: Locator;
  readonly productsList: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByTestId("store-search-input");
    this.productsList = page.getByTestId("products-list");
  }

  async searchForProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
  }

  getProductLink(productName: string): Locator {
    return this.productsList.getByRole("link").filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  async openProduct(productName: string): Promise<void> {
    await this.getProductLink(productName).click();
  }
}
