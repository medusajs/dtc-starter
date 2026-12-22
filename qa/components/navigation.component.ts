import { type Page, type Locator } from "@playwright/test";

export class NavigationComponent {
  private readonly menuButton: Locator;
  private readonly storeLink: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByTestId("nav-menu-button");
    this.storeLink = page.getByTestId("store-link");
    this.cartLink = page.getByTestId("nav-cart-link");
  }

  async openStore(): Promise<void> {
    await this.menuButton.click();
    await this.storeLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
