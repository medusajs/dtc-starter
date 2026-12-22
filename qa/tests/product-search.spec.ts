import { test, expect } from "../fixtures/ui.fixtures";
import { sweatpants, sweatshirt } from "../data/products";

test("Search for an existing product", async ({ page, navigation, storePage }) => {
  const product = sweatpants;

  await page.goto("/");
  await navigation.openStore();

  const unrelatedProduct = storePage.productsList.getByText(sweatshirt.name, { exact: true });

  await expect(unrelatedProduct).toBeVisible();

  await storePage.searchForProduct(product.name);

  await expect(storePage.searchInput).toHaveValue(product.name);

  await expect(page).toHaveURL((url) => url.searchParams.get("product[query]") === product.name);

  await expect(unrelatedProduct).toBeHidden();
  await expect(storePage.getProductLink(product.name)).toBeVisible();

  await storePage.openProduct(product.name);

  await expect(page).toHaveURL((url) => url.pathname.endsWith(`/products/${product.handle}`));

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: product.name,
      exact: true,
    }),
  ).toBeVisible();
});
