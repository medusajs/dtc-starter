import { test, expect } from "../fixtures/ui.fixtures";
import { createCartSelection } from "../factories/cart.factory";

const selections = [createCartSelection({ size: "M" }), createCartSelection({ size: "L" })];

for (const selection of selections) {
  const { product, size, expectedQuantity } = selection;

  test(`Add ${product.name}, size ${size}, to cart`, async ({
    page,
    navigation,
    storePage,
    productPage,
    cartPage,
  }) => {
    await page.goto("/");
    await navigation.openStore();
    await storePage.openProduct(product.name);

    await expect(productPage.heading).toHaveText(product.name);
    await productPage.selectSize(size);
    const productPrice = await productPage.getPrice();
    await productPage.addToCart();

    await expect(navigation.cartLink).toHaveText(`Cart (${expectedQuantity})`);
    await navigation.openCart();

    await expect(page).toHaveURL((url) => url.pathname.endsWith("/cart"));

    await expect(cartPage.getItemTitle(product.name)).toHaveText(product.name);
    await expect(cartPage.getItemVariant(product.name, size)).toBeVisible();
    await expect(cartPage.getItemQuantity(product.name)).toHaveValue(expectedQuantity.toString());
    await expect(cartPage.getItemUnitPrice(product.name)).toHaveText(productPrice);
  });
}
