import { test, expect } from "../fixtures/ui.fixtures";
import { NavigationComponent } from "../components/navigation.component";
import { createCartSelection } from "../factories/cart.factory";
import { CartPage } from "../pages/cart.page";

test("Guest carts are isolated between browser sessions", async ({
  browser,
  page,
  baseURL,
  navigation,
  storePage,
  productPage,
  cartPage,
}) => {
  const { product, size, expectedQuantity } = createCartSelection();
  const expectedCartText = `Cart (${expectedQuantity})`;
  const secondContext = await browser.newContext({ baseURL });

  try {
    const secondPage = await secondContext.newPage();
    const secondNavigation = new NavigationComponent(secondPage);
    const secondCartPage = new CartPage(secondPage);

    await Promise.all([page.goto("/"), secondPage.goto("/")]);
    await secondNavigation.openCart();
    await expect(secondPage).toHaveURL((url) => url.pathname.endsWith("/cart"));

    await expect(navigation.cartLink).toHaveText("Cart (0)");
    await expect(secondCartPage.emptyCartMessage).toBeVisible();
    await expect(secondNavigation.cartLink).toHaveText("Cart (0)");

    await navigation.openStore();
    await storePage.openProduct(product.name);
    await expect(productPage.heading).toHaveText(product.name);
    await productPage.selectSize(size);
    await productPage.addToCart();
    await expect(navigation.cartLink).toHaveText(expectedCartText);

    await secondPage.reload();
    await expect(secondCartPage.emptyCartMessage).toBeVisible();
    await expect(secondNavigation.cartLink).toHaveText("Cart (0)");

    await page.reload();
    await expect(navigation.cartLink).toHaveText(expectedCartText);
    await navigation.openCart();
    await expect(cartPage.getItemTitle(product.name)).toHaveText(product.name);
    await expect(cartPage.getItemVariant(product.name, size)).toBeVisible();
  } finally {
    await secondContext.close();
  }
});
