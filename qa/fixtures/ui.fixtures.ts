import { test as base } from "@playwright/test";

import { StorePage } from "../pages/store.page";
import { ProductPage } from "../pages/product.page";
import { CartPage } from "../pages/cart.page";
import { NavigationComponent } from "../components/navigation.component";

type UiFixtures = {
  navigation: NavigationComponent;
  storePage: StorePage;
  productPage: ProductPage;
  cartPage: CartPage;
};

export const test = base.extend<UiFixtures>({
  navigation: async ({ page }, use) => {
    await use(new NavigationComponent(page));
  },

  storePage: async ({ page }, use) => {
    await use(new StorePage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect } from "@playwright/test";
