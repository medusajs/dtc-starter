import { type Page, type Locator } from "@playwright/test";

export class CartPage {
  readonly emptyCartMessage: Locator;
  private readonly cartItems: Locator;

  constructor(page: Page) {
    this.emptyCartMessage = page.getByTestId("empty-cart-message");
    this.cartItems = page.getByTestId("product-row");
  }

  getCartItem(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }

  getItemTitle(productName: string): Locator {
    return this.getCartItem(productName).getByTestId("product-title");
  }

  getItemVariant(productName: string, size: string): Locator {
    return this.getCartItem(productName).getByText(`Variant: ${size}`, { exact: true });
  }

  getItemQuantity(productName: string): Locator {
    return this.getCartItem(productName).getByTestId("product-select-button");
  }

  getItemUnitPrice(productName: string): Locator {
    return this.getCartItem(productName).getByTestId("product-unit-price");
  }
}
